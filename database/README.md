# Demandes JDB Digital dans MySQL

La table `demandes` contient les coordonnées, le projet, le message et le statut de suivi. GitHub Pages continue d’envoyer les demandes à Formspree. L’import CSV permet de récupérer les demandes existantes et de répéter l’opération sans réinsérer les mêmes lignes.

## Créer la table

Créez une base privée `jdb_digital` sur MySQL 8.4. Appliquez `schema.sql` avec un compte administrateur.

```sh
mysql -u admin -p jdb_digital < database/schema.sql
```

Pour l’import, utilisez un compte dédié disposant de `INSERT` et `UPDATE` sur `demandes`. Pour la consultation, utilisez un compte disposant de `SELECT`. Les identifiants restent sur votre machine ou serveur. Aucune connexion MySQL n’est ajoutée au site.

## Importer

1. Dans le tableau de bord privé Formspree, exportez les réponses du formulaire JDB Digital en CSV. Enregistrez le fichier en dehors du dépôt.
2. Installez le client Python dans un environnement virtuel.

   ```sh
   python3 -m venv .venv
   .venv/bin/pip install -r database/requirements.txt
   ```

3. Configurez `JDB_MYSQL_HOST`, `JDB_MYSQL_PORT`, `JDB_MYSQL_DATABASE`, `JDB_MYSQL_USER` et `JDB_MYSQL_PASSWORD` dans le terminal. Pour une instance distante, indiquez `JDB_MYSQL_CA` si votre hébergeur fournit un certificat d’autorité spécifique.
4. Lancez l’import.

   ```sh
   .venv/bin/python database/import_formspree.py /chemin/prive/demandes.csv
   ```

Le fichier doit contenir au moins une adresse e-mail ou un téléphone par ligne. Le script reconnaît les champs envoyés par le site et, si disponibles, un identifiant Formspree et une date ISO. Sans identifiant, l’empreinte des champs et de la date permet de reconnaître les doublons. Sans identifiant ni date, deux lignes aux champs identiques sont considérées comme une seule demande. Une ligne invalide annule l’import entier.

## Consulter les demandes

```sql
SELECT id, recue_le, type_de_projet, prestation, activite, nom, email, telephone
FROM demandes
WHERE statut = 'nouvelle'
ORDER BY COALESCE(recue_le, importee_le) DESC;
```

L’import est manuel. Pour recevoir automatiquement chaque demande dans une base de production, il faudra un service privé capable de recevoir les événements de Formspree et de les écrire dans MySQL. Le site public et les notifications Formspree fonctionnent indépendamment de la base.
