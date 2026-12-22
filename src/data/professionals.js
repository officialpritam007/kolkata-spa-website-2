// REAL PHOTOS: put files in public/images/professionals/ and set the paths, e.g.
//   'Raj Sena': ['/images/professionals/raj-1.jpg', '/images/professionals/raj-2.jpg']
// The first path is the main photo; up to 6 more fill the gallery. Empty slots stay blank.
const photos = {}

const names = ['Raj Sena', 'Suman Sen', 'Dip Roy', 'Sourav Das', 'Dipen Nath',
  'Soma Pal', 'Dipa Mukhargee', 'Premjit Thakur', 'Rina Dasgupta', 'Sunaina Sen']

export const professionals = names.map(name => ({
  id: name.toLowerCase().replace(/\s+/g, '-'),
  name,
  title: 'Spa & Wellness Professional',
  photos: Array.from({ length: 7 }, (_, i) => photos[name]?.[i] ?? '')
}))
