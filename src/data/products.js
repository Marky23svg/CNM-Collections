// Replace `img: null` with an imported photo (put files in src/assets/images/).
export const categories = [
  { name: 'Apparel', items: ['T-Shirts', 'Polo Shirts', 'Long Sleeves'] },
  { name: 'Everyday Essentials', items: ['Tote Bags', 'Mugs', 'Mousepads', 'Notepads', 'Bookmarks'] },
  { name: 'Custom Accessories', items: ['Keychains', 'Stickers', 'Acrylic Products', 'Metal Products', 'PVC Products', 'Ref Magnets'] },
  { name: 'Print & Personalization', items: ['Calling Cards', 'ID Cards', 'Laminated Products', 'Photo Puzzles', 'Invitations'] },
  { name: 'Special Occasions', items: ['Wedding Souvenirs', 'Birthday Souvenirs', 'Reunion Souvenirs', 'Personalized Gifts', 'Customized Bundles'] },
]
export const products = categories.flatMap((c) => c.items.map((name) => ({ name, category: c.name, img: null })))
export const gallery = [
  { label: 'Custom Apparel', img: null, span: 'md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto' },
  { label: 'Printed Tote Bags', img: null, span: 'md:col-span-5 aspect-[4/3]' },
  { label: 'Personalized Mugs', img: null, span: 'md:col-span-5 aspect-square' },
  { label: 'Acrylic Keychains', img: null, span: 'md:col-span-4 aspect-square' },
  { label: 'Stickers', img: null, span: 'md:col-span-4 aspect-[4/5]' },
  { label: 'Wedding Souvenirs', img: null, span: 'md:col-span-4 aspect-[4/5]' },
  { label: 'Birthday Merchandise', img: null, span: 'md:col-span-6 aspect-[4/3]' },
  { label: 'Business Promotional Products', img: null, span: 'md:col-span-6 aspect-[4/3]' },
]
