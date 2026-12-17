export const products = [
  { name: 'The Solstice', type: 'Hand-beaded shoulder bag', price: '₦48,000', image: 'photo-1591561954557-26941169b49e', label: 'BESTSELLER' },
  { name: 'After Hours', type: 'Crystal evening bag', price: '₦62,000', image: 'photo-1584917865442-de89df76afd3', label: 'JUST LANDED' },
  { name: 'Sunday Muse', type: 'Pearl mini bag', price: '₦54,000', image: 'photo-1584917865442-de89df76afd3', label: 'HANDMADE' },
  { name: 'Golden Hour', type: 'Beaded top-handle bag', price: '₦58,000', image: 'photo-1590874103328-eac38a683ce7', label: 'HANDMADE' },
]

export const imageUrl = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
