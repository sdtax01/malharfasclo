// Writes real HTML for every route (for SEO and static hosting), plus sitemap, robots and 404.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
const { render, routes, seo, productSchema, business } = await import('../dist-ssr/entry-server.js')

const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const meta = (html, attr, name, value) => html.replace(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`), (_, a, b) => a + esc(value) + b)

const org = {
  '@context': 'https://schema.org', '@type': 'Organization', name: business.name, url: business.url,
  logo: `${business.url}/logo.png`, telephone: `+${business.whatsapp}`, ...(business.email && { email: business.email }),
  address: { '@type': 'PostalAddress', streetAddress: business.address.street, addressLocality: business.address.city, addressRegion: business.address.region, postalCode: business.address.postalCode, addressCountry: business.address.country },
}
const ld = (o, id) => `<script type="application/ld+json"${id ? ` id="${id}"` : ''}>${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`

function page(route, m) {
  const url = business.url + (route === '/' ? '/' : `${route}/`)
  let h = template.replace(/<title>.*<\/title>/, () => `<title>${esc(m.title)}</title>`)
  h = meta(h, 'name', 'description', m.description)
  h = meta(h, 'property', 'og:title', m.title)
  h = meta(h, 'property', 'og:description', m.description)
  h = meta(h, 'property', 'og:url', url)
  h = meta(h, 'property', 'og:image', business.url + (m.image ?? '/og-image.jpg'))
  h = h.replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + url)
  const schema = productSchema(route)
  // React puts image preload hints first in the markup; they belong in <head>.
  const [, preloads, body] = render(route).match(/^((?:<link rel="preload"[^>]*>)*)([\s\S]*)$/)
  h = h.replace('</head>', () => `${preloads}${ld(org)}${schema ? ld(schema, 'ld-products') : ''}</head>`)
  return h.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

for (const route of routes) {
  const dir = `dist${route === '/' ? '' : route}`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/index.html`, page(route, seo[route]))
}
writeFileSync('dist/404.html', page('/404', { title: `Page not found | ${business.name}`, description: seo['/'].description }).replace('</head>', '<meta name="robots" content="noindex"></head>').replace(/<link rel="canonical"[^>]*>/, ''))
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${business.url}${r === '/' ? '/' : r + '/'}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${business.url}/sitemap.xml\n`)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${routes.length} pages`)
