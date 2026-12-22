import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { business } from './src/data/config.js'
import { locations } from './src/data/locations.js'

// Netlify sets URL to the site's primary domain. Set SITE_URL to override.
const site = (process.env.SITE_URL || process.env.URL || 'http://localhost:4173').replace(/\/$/, '')

const seo = () => ({
  name: 'seo',
  transformIndexHtml: html => html.replaceAll('%SITE_URL%', site).replace('%SCHEMA%', JSON.stringify({
    '@context': 'https://schema.org', '@type': 'LocalBusiness', name: business.name, url: `${site}/`,
    telephone: `+${business.whatsapp}`, email: business.email, image: `${site}/og.png`,
    address: { '@type': 'PostalAddress', addressLocality: business.city, addressRegion: business.region, addressCountry: 'IN' },
    areaServed: locations.map(name => ({ '@type': 'Place', name: `${name}, Kolkata` }))
  }).replace(/</g, '\\u003c')),
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n` })
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n` })
  }
})

export default defineConfig({ plugins: [react(), seo()] })
