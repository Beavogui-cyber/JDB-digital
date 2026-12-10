import argparse
import csv
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import sys
import unicodedata

import mysql.connector


LIMITS = {
    'type_de_projet': 80, 'prestation': 160, 'activite': 200, 'ville': 120,
    'nom': 160, 'email': 254, 'telephone': 40, 'message': 10000,
}
ALIASES = {'_replyto': 'email', 'phone': 'telephone', 'name': 'nom'}


def normalize_header(header):
    return ''.join(
        char for char in unicodedata.normalize('NFKD', header.strip().lower())
        if not unicodedata.combining(char)
    ).replace(' ', '_')


def parse_row(row):
    fields = {}
    for header, value in row.items():
        key = normalize_header(header)
        fields[ALIASES.get(key, key)] = (value or '').strip()
    values = tuple(fields.get(key) or None for key in LIMITS)
    if not (fields.get('email') or fields.get('telephone')):
        raise ValueError('adresse e-mail ou téléphone manquant')
    for key, value in zip(LIMITS, values):
        if value and len(value) > LIMITS[key]:
            raise ValueError(f'champ {key} trop long')
    timestamp = next((fields[key] for key in ('submitted_at', 'timestamp', 'created_at', '_timestamp', 'date') if fields.get(key)), '')
    received = None
    if timestamp:
        try:
            received = datetime.fromisoformat(timestamp)
            if received.tzinfo:
                received = received.astimezone(timezone.utc).replace(tzinfo=None)
        except ValueError:
            raise ValueError('date invalide, format ISO attendu') from None
    source_id = fields.get('submission_id') or fields.get('_id') or fields.get('id')
    source = ['formspree', source_id] if source_id else ['formspree', timestamp, *values]
    key = hashlib.sha256(json.dumps(source, ensure_ascii=False).encode()).digest()
    return (key, received, *values)


def import_csv(connection, path):
    with path.open(encoding='utf-8-sig', newline='') as stream, connection.cursor() as cursor:
        reader = csv.DictReader(stream)
        if not reader.fieldnames:
            raise ValueError('Le fichier CSV ne contient aucun en-tête.')
        inserted = 0
        total = 0
        columns = ', '.join(LIMITS)
        placeholders = ', '.join(['%s'] * (2 + len(LIMITS)))
        for row in reader:
            try:
                if None in row:
                    raise ValueError('plus de valeurs que de colonnes')
                values = parse_row(row)
            except ValueError as error:
                raise ValueError(f'Ligne {reader.line_num} : {error}') from None
            cursor.execute(
                f'INSERT INTO demandes (cle_import, recue_le, {columns}) VALUES ({placeholders}) '
                'ON DUPLICATE KEY UPDATE id = id',
                values,
            )
            total += 1
            inserted += cursor.rowcount == 1
        connection.commit()
        return inserted, total


def main():
    parser = argparse.ArgumentParser(description='Importer un export Formspree CSV dans MySQL.')
    parser.add_argument('csv', type=Path)
    args = parser.parse_args()
    host = os.getenv('JDB_MYSQL_HOST', '127.0.0.1')
    tls = {}
    if host not in ('127.0.0.1', 'localhost', '::1'):
        tls = {'ssl_ca': os.environ.get('JDB_MYSQL_CA', '/etc/ssl/certs/ca-certificates.crt'),
               'ssl_verify_cert': True, 'ssl_verify_identity': True}
    connection = None
    try:
        connection = mysql.connector.connect(
            host=host, port=int(os.getenv('JDB_MYSQL_PORT', '3306')),
            user=os.getenv('JDB_MYSQL_USER', 'jdb_import'),
            password=os.environ['JDB_MYSQL_PASSWORD'],
            database=os.getenv('JDB_MYSQL_DATABASE', 'jdb_digital'),
            charset='utf8mb4', connection_timeout=10, **tls,
        )
        inserted, total = import_csv(connection, args.csv)
        print(f'{inserted} nouvelle(s) demande(s) sur {total} ligne(s).')
    except mysql.connector.Error as error:
        print(f'Erreur MySQL ({error.errno}). Import annulé.', file=sys.stderr)
        return 1
    except KeyError:
        print('Définissez JDB_MYSQL_PASSWORD hors du dépôt.', file=sys.stderr)
        return 1
    except (OSError, ValueError, csv.Error) as error:
        print(f'Import annulé : {error}', file=sys.stderr)
        return 1
    finally:
        if connection:
            connection.close()
    return 0


if __name__ == '__main__':
    sys.exit(main())
