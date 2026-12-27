/**
 * The whole catalogue. To add a design or colour, add an entry here and put the
 * images in public/images. No component changes are needed.
 * Price, stock and SKU fields can be added here later for a cart and checkout.
 */
export type View = { label: string; src: string }
export type Variant = { id: string; name: string; swatch: string; views: View[] }
export type Product = {
  id: string
  name: string
  description: string
  availability: string
  variants: Variant[]
  age?: string
  /** Leave empty until verified. The site then invites the visitor to ask. */
  contents?: string[]
}
export type CategoryId = 'cotton-caps' | 'diy-kits' | 'pop-white-toys'
export type Category = {
  id: CategoryId
  name: string
  headline: string
  intro: string
  cover: string
  accent: string
  products: Product[]
}

const img = (n: string) => `/images/${n}.webp`
const capViews = (c: string): View[] => [
  { label: 'Front', src: img(`cap-${c}-front`) },
  { label: 'Side', src: img(`cap-${c}-side`) },
  { label: 'Back', src: img(`cap-${c}-back`) },
]
const one = (id: string, name: string, swatch: string, src: string): Variant => ({ id, name, swatch, views: [{ label: name, src: img(src) }] })
const ASK = 'Ask for availability'

export const categories: Category[] = [
  {
    id: 'cotton-caps',
    name: 'Cotton Caps',
    headline: 'Everyday cotton caps, in three colours',
    intro: 'Our lead collection. Pick a colour, turn the cap, and send us an enquiry for the one you like.',
    cover: img('cap-navy-front'),
    accent: '#1b2a4e',
    products: [
      {
        id: 'classic-cotton-cap',
        name: 'Classic Cotton Cap',
        description: 'A six-panel cotton cap with a curved peak, stitched eyelets and an adjustable back.',
        availability: ASK,
        variants: [
          { id: 'white', name: 'Crisp White', swatch: '#efece4', views: capViews('white') },
          { id: 'navy', name: 'Navy Blue', swatch: '#1b2a4e', views: capViews('navy') },
          { id: 'beige', name: 'Beige', swatch: '#c9ad82', views: capViews('beige') },
        ],
      },
    ],
  },
  {
    id: 'diy-kits',
    name: 'Painting & DIY Kits',
    headline: 'Less screen time. More creative time.',
    intro: 'Encouraging little minds to explore creativity, imagination and hands-on activities beyond screens.',
    cover: img('kit-main'),
    accent: '#1f7a8c',
    products: [
      {
        id: 'paint-your-own-kit',
        name: 'Paint-Your-Own DIY Kit',
        description: 'White figures, paints and brushes, ready for a child to colour their own way.',
        availability: ASK,
        age: 'Depends on the kit. Please confirm before ordering.',
        contents: [],
        variants: [
          { id: 'tray', name: 'Full tray', swatch: '#1f7a8c', views: [{ label: 'Top', src: img('kit-main') }, { label: 'Angle', src: img('kit-angle') }] },
        ],
      },
      {
        id: 'colouring-activity',
        name: 'Colouring Activity Set',
        description: 'Outline artwork and colours for quiet, hands-on time at the table.',
        availability: ASK,
        age: 'Depends on the set. Please confirm before ordering.',
        contents: [],
        variants: [one('set', 'Colouring set', '#f46036', 'kit-colouring')],
      },
    ],
  },
  {
    id: 'pop-white-toys',
    name: 'Pop White Toys',
    headline: 'Create your own colourful world',
    intro: 'White figures that start blank. Choose the colours and make each one your own.',
    cover: img('toys-painted'),
    accent: '#9e0b1f',
    products: [
      {
        id: 'toy-combination',
        name: 'Friends Combination',
        description: 'Four figures together. Switch between the plain white set and one way it could be painted.',
        availability: ASK,
        variants: [
          one('white', 'Plain white', '#f4f2ec', 'toys-white'),
          one('painted', 'Painted example', 'conic-gradient(#d7263d,#ffc43d,#3aa856,#1b98e0,#6a4c93,#d7263d)', 'toys-painted'),
        ],
      },
      ...(['Elephant', 'Owl', 'Turtle', 'Rabbit'] as const).map((n): Product => ({
        id: `toy-${n.toLowerCase()}`,
        name: `${n} Figure`,
        description: `A plain white ${n.toLowerCase()} figure to paint in any colours.`,
        availability: ASK,
        variants: [one('white', 'White', '#f4f2ec', `toy-${n.toLowerCase()}-white`)],
      })),
    ],
  },
]

export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!
export const palette = ['#d7263d', '#f46036', '#ffc43d', '#3aa856', '#1b98e0', '#6a4c93', '#ef6f9f']
export const teasers = ['soon-a', 'soon-b', 'soon-c'].map(img)
export const imageNote = 'Product visuals are digital illustrations. Ask us for photos of current designs before ordering.'
