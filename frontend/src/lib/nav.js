// Main navbar items. Introduction / Cast / Author are sections on Home (hash links).
export const mainNav = [
  { label: 'Home', to: '/', hash: '' },
  { label: 'Introduction', to: '/', hash: 'introduction' },
  { label: 'Cast', to: '/', hash: 'cast' },
  { label: 'Author', to: '/', hash: 'author' },
]

// Extra pages, reachable from the hamburger menu only.
export const extraNav = [
  { label: 'Place', to: '/place', note: 'Where the summer happened' },
  { label: 'Postcard', to: '/postcard', note: 'Write someone from Italy' },
  { label: 'Notes', to: '/notes', note: 'A journal of your own' },
  { label: 'La Foto', to: '/la-foto', note: 'Turn a photo into a keepsake' },
]
