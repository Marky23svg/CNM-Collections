import tshirt from '../assets/images/collections/t-shirt.jpg'
import polo from '../assets/images/collections/polo-shirt.jpg'
import longsleeve from '../assets/images/collections/long-sleeve.jpg'
import totebag from '../assets/images/collections/tote-bag.jpg'
import mug from '../assets/images/collections/mug.jpg'
import mousepad from '../assets/images/collections/mousepad.jpg'
import notepad from '../assets/images/collections/notepad.png'
import bookmark from '../assets/images/collections/bookmark.jpg'
import sticker from '../assets/images/collections/sticker.jpg'
import acrylic from '../assets/images/collections/acrylic.jpg'
import refmagnet from '../assets/images/collections/ref-magnet.jpg'
import idcard from '../assets/images/collections/id-card.jpg'
import callingcard from '../assets/images/collections/calling-card.jpg'
import invitations from '../assets/images/collections/invitations.png'
import laminate from '../assets/images/collections/laminate.jpg'
import metalproduct from '../assets/images/collections/metal-product.png'
import photopuzzle from '../assets/images/collections/photo-puzzle.jpg'
import birthdaysouvenir from '../assets/images/collections/birthday-souvenir.jpg'
import keychain from '../assets/images/collections/keychain.png'

const imgMap = {
  'T-Shirts': tshirt,
  'Polo Shirts': polo,
  'Long Sleeves': longsleeve,
  'Tote Bags': totebag,
  'Mugs': mug,
  'Mousepads': mousepad,
  'Notepads': notepad,
  'Bookmarks': bookmark,
  'Stickers': sticker,
  'Acrylic Products': acrylic,
  'Ref Magnets': refmagnet,
  'ID Cards': idcard,
  'Calling Cards': callingcard,
  'Invitations': invitations,
  'Laminated Products': laminate,
  'Metal Products': metalproduct,
  'Photo Puzzles': photopuzzle,
  'Birthday Souvenirs': birthdaysouvenir,
  'Keychains': keychain,
}

export const categories = [
  { name: 'Apparel', items: ['T-Shirts', 'Polo Shirts', 'Long Sleeves'] },
  { name: 'Everyday Essentials', items: ['Tote Bags', 'Mugs', 'Mousepads', 'Notepads', 'Bookmarks'] },
  { name: 'Custom Accessories', items: ['Keychains', 'Stickers', 'Acrylic Products', 'Metal Products', 'Ref Magnets'] },
  { name: 'Print & Personalization', items: ['Calling Cards', 'ID Cards', 'Laminated Products', 'Photo Puzzles', 'Invitations'] },
  { name: 'Special Occasions', items: ['Birthday Souvenirs'] },
]
export const products = categories.flatMap((c) => c.items.map((name) => ({ name, category: c.name, img: imgMap[name] ?? null })))
import customApparel from '../assets/images/gallery/custom-apparel.png'
import printedTotebags from '../assets/images/gallery/printed-totebags.png'
import personalizedMugs from '../assets/images/gallery/personalized-mugs.png'
import acrylicKeychains from '../assets/images/gallery/acrylic-keychains.png'
import stickers from '../assets/images/gallery/stickers.png'
import weddingSouvenirs from '../assets/images/gallery/wedding-souvenirs.png'
import businessPromotional from '../assets/images/gallery/business-promotional.png'
import birthdaymerchandise from '../assets/images/gallery/birthday-merchandise.jpg' 

export const gallery = [
  { label: 'Custom Apparel', img: customApparel, span: 'md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto' },
  { label: 'Printed Tote Bags', img: printedTotebags, span: 'md:col-span-5 aspect-[4/3]' },
  { label: 'Personalized Mugs', img: personalizedMugs, span: 'md:col-span-5 aspect-square' },
  { label: 'Acrylic Keychains', img: acrylicKeychains, span: 'md:col-span-4 aspect-square' },
  { label: 'Stickers', img: stickers, span: 'md:col-span-4 aspect-[4/5]' },
  { label: 'Wedding Souvenirs', img: weddingSouvenirs, span: 'md:col-span-4 aspect-[4/5]' },
  { label: 'Birthday Merchandise', img: birthdaymerchandise, span: 'md:col-span-6 aspect-[4/3]' },
  { label: 'Business Promotional Products', img: businessPromotional, span: 'md:col-span-6 aspect-[4/3]' },
]
