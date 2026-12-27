/** All business details live here. Empty values are hidden on the site. */
export const business = {
  name: 'Malhar Fasclo & Co.',
  domain: 'malharfasclo.in',
  url: 'https://malharfasclo.in',
  phone: '7030827708',
  phoneDisplay: '+91 70308 27708',
  whatsapp: '917030827708', // country code + number, digits only
  email: '', // TODO: add your business email, e.g. 'hello@malharfasclo.in'
  address: {
    lines: ['Utkarsha Nivas, Plot No. 04', 'Near Pratik Electricals, Maher Sanstha Rd', 'Manjari Khurd, Pune 412307'],
    street: 'Utkarsha Nivas, Plot No. 04, Near Pratik Electricals, Maher Sanstha Rd, Manjari Khurd',
    city: 'Pune', region: 'Maharashtra', postalCode: '412307', country: 'IN',
  },
  socials: [] as { label: string; url: string }[], // e.g. { label: 'Instagram', url: 'https://instagram.com/…' }
}

export const fullAddress = business.address.lines.join(', ')
export const waLink = (text = `Hello ${business.name}, I would like to enquire about your products.`) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`
