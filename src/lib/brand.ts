// Every real-world fact the site uses lives here. Fill the TODOs and every button updates.
export const BRAND = {
  name: 'Caprese',
  tagline: 'Pizza & Pasta',
  city: 'Doha, Qatar',
  instagramHandle: '@caprese.qa',
  instagram: 'https://www.instagram.com/caprese.qa/',
  // TODO: client's own page on their delivery app (Talabat / Snoonu / …). Falls back to Instagram.
  orderUrl: '',
  // TODO: WhatsApp number, digits only with country code, e.g. '974XXXXXXXX'
  whatsapp: '',
  // TODO: phone for tel: link
  phone: '',
  // TODO: the client's own Google Maps link (resolve to the exact place)
  mapsUrl: '',
  // TODO: exact address line
  address: '',
  // TODO: real opening hours
  hours: [] as { days: string; time: string }[],
}

export const orderHref = () => BRAND.orderUrl || BRAND.instagram
export const waHref = (text = 'Hi Caprese! I’d like to order') =>
  BRAND.whatsapp ? `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}` : BRAND.instagram

const base = import.meta.env.BASE_URL
export const img = (p: string) => `${base}img/${p}`
export const asset = (p: string) => `${base}${p}`
