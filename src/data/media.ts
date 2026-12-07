export const food = {
  hero: {
    src: '/food/hero.webp',
    srcSet:
      '/food/hero-900.webp 900w, /food/hero-1400.webp 1400w, /food/hero.webp 1600w',
    alt: 'Comida boliviana en primer plano: carnes a la parrilla, papas, ajíes y salsas sobre papel de horno.',
    credit: 'Popular Cocina Boliviana',
    position: 'center 42%',
  },
  chef: {
    src: '/food/chef.webp',
    srcSet: '/food/chef-600.webp 600w, /food/chef-900.webp 900w, /food/chef.webp 1200w',
    alt: 'Cocinero de Popular Cocina Boliviana trabajando al fuego en la cocina abierta.',
    credit: 'Popular Cocina Boliviana',
  },
  saltenas: {
    src: '/food/saltenas.webp',
    srcSet:
      '/food/saltenas-800.webp 800w, /food/saltenas-1200.webp 1200w, /food/saltenas.webp 1600w',
    alt: 'Salteñas bolivianas recién horneadas sobre una bandeja.',
    credit: 'Ruditaly · Wikimedia Commons · CC BY-SA 4.0',
  },
  silpancho: {
    src: '/food/silpancho.webp',
    alt: 'Silpancho cochabambino con carne, arroz, papas, huevo y ensalada.',
    credit: 'Alexander Vaca Rivas · Wikimedia Commons · CC BY-SA 4.0',
  },
  platoPaceno: {
    src: '/food/plato-paceno.webp',
    alt: 'Plato paceño con papas, choclo, habas y queso.',
    credit: 'Martha Astroña Escobar · Wikimedia Commons · CC BY-SA 4.0',
  },
  ajiGallina: {
    src: '/food/aji-gallina.webp',
    alt: 'Ají de gallina servido con papas y arroz.',
    credit: 'Dtarazona · Wikimedia Commons · dominio público',
  },
} as const

export const brand = {
  umsa: '/brand/umsa-logo.png',
  popular: '/brand/popular-logo.webp',
} as const

export const systemPreview = {
  src: '/system/preview.webp',
  srcSet: '/system/preview-900.webp 900w, /system/preview.webp 1440w',
  alt: 'Captura del sistema web de Popular Cocina Boliviana: portada con fotografía de comida y navegación.',
} as const

export const imageCredits = [
  'Popular Cocina Boliviana · fotografías públicas del sistema web',
  'Ruditaly · Salteñas · Wikimedia Commons · CC BY-SA 4.0',
  'Alexander Vaca Rivas · Silpancho Cochabambino · CC BY-SA 4.0',
  'Martha Astroña Escobar · Plato paceño · CC BY-SA 4.0',
  'Dtarazona · Ají de gallina · Wikimedia Commons · dominio público',
] as const
