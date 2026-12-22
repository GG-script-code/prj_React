// Sezioni del menu: `id` è il nome usato dall'API e nell'indirizzo della pagina.
export const SECTIONS = [
  { id: 'world', label: 'World' },
  { id: 'technology', label: 'Technology' },
  { id: 'science', label: 'Science' },
  { id: 'arts', label: 'Arts' },
];

// Nomi dell'API poco leggibili, da mostrare in modo più chiaro.
const READABLE_NAMES = { us: 'U.S.', nyregion: 'New York' };

export function getSectionName(section) {
  return READABLE_NAMES[section] || section;
}
