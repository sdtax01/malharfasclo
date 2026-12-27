import { categories } from './products'

export const seo: Record<string, { title: string; description: string; image?: string }> = {
  '/': { title: 'Malhar Fasclo & Co. | Cotton Caps, DIY Kits & Pop White Toys, Pune', description: 'Creativity, comfort and colours in one place. Cotton caps, painting and DIY kits, and Pop White toys from Malhar Fasclo & Co., Pune.' },
  '/about': { title: 'About Us | Malhar Fasclo & Co.', description: 'The vision, mission and philosophy behind Malhar Fasclo & Co., a creative lifestyle products brand in Pune.' },
  '/products': { title: 'Products | Malhar Fasclo & Co.', description: 'Browse cotton caps, painting and DIY kits, Pop White toys and upcoming collections.' },
  '/products/cotton-caps': { title: 'Cotton Caps in White, Navy & Beige | Malhar Fasclo & Co.', description: 'Six-panel cotton caps in Crisp White, Navy Blue and Beige. View each colour and enquire on WhatsApp.', image: '/images/cap-navy-front.webp' },
  '/products/diy-kits': { title: 'Painting & DIY Creative Kits for Children | Malhar Fasclo & Co.', description: 'Less screen time, more creative time. Paint-your-own kits and colouring activities.', image: '/images/kit-main.webp' },
  '/products/pop-white-toys': { title: 'Pop White Toys to Paint | Malhar Fasclo & Co.', description: 'Create your own colourful world with plain white figures ready to be painted.', image: '/images/toys-painted.webp' },
  '/products/coming-soon': { title: 'Coming Soon | Malhar Fasclo & Co.', description: 'Something exciting is coming. New ideas and collections from Malhar Fasclo & Co.' },
  '/contact': { title: 'Contact Us | Malhar Fasclo & Co., Manjari Khurd, Pune', description: 'Call or WhatsApp +91 70308 27708, or visit us at Manjari Khurd, Pune 412307.' },
}
export const routes = Object.keys(seo)
export const productSchema = (path: string) => {
  const c = categories.find((x) => path === `/products/${x.id}`)
  return c && {
    '@context': 'https://schema.org', '@type': 'ItemList', name: c.name,
    itemListElement: c.products.map((p, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: { '@type': 'Product', name: p.name, description: p.description, brand: { '@type': 'Brand', name: 'Malhar Fasclo & Co.' }, image: `https://malharfasclo.in${p.variants[0].views[0].src}` },
    })),
  }
}
