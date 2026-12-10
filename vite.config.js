import { defineConfig, loadEnv } from 'vite'
import { formEndpoint } from './src/submissions.js'

const contentSecurityPolicy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "media-src 'self'",
  "font-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const usesForms = [env.VITE_QUOTE_FORM_URL, env.VITE_ORDER_FORM_URL].some(formEndpoint)
  const policy = usesForms ? contentSecurityPolicy + '; connect-src https://formspree.io' : contentSecurityPolicy
  return {
    plugins: [{
      name: 'jdb-production-content-security-policy',
      apply: 'build',
      transformIndexHtml() {
        return [{
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
          injectTo: 'head-prepend',
        }]
      },
    }],
  }
})
