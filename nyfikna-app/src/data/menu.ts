export const allergens = {
  wheat: {
    label: 'Vete (gluten)',
    path: 'M8 21 18 4M10 17c-4-1-5-4-4-7 3 1 5 3 4 7Zm3-5c-3-1-4-4-3-6 3 1 4 3 3 6Zm-3 5c2-3 5-4 8-3-1 3-4 5-8 3Zm3-5c1-3 4-5 7-4-1 3-3 5-7 4Z',
  },
  oats: {
    label: 'Havre (gluten)',
    path: 'M12 21V4m0 6-5-3m5 7 5-3m-5 7-5-3M6 5c-2 0-3 3-1 4 2 1 3-3 1-4Zm12 4c2 0 3 3 1 4-2 1-3-3-1-4ZM6 13c-2 0-3 3-1 4 2 1 3-3 1-4Z',
  },
  milk: {
    label: 'Mjölk',
    path: 'M9 3h6v4l3 4v9a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-9l3-4V3Zm0 4h6M6 12h12',
  },
  egg: {
    label: 'Ägg',
    path: 'M12 3c-3 0-7 7-7 12a7 6 0 0 0 14 0c0-5-4-12-7-12Z',
  },
  almond: {
    label: 'Mandel',
    path: 'M20 4C11 3 4 8 4 14a6 6 0 0 0 6 6c6 0 11-7 10-16ZM7 17l10-10',
  },
} as const;

export type Allergen = keyof typeof allergens;
export type MenuItem = {
  name: string;
  price: number;
  allergens: readonly Allergen[];
};

export const favorites = [
  {
    name: 'Kardemummabulle',
    price: 42,
    allergens: ['wheat', 'milk', 'egg'],
    description: 'Smörig, snurrad för hand och full av nystött kardemumma.',
    image: 'bulle',
    alt: 'Gyllene kardemummabulle på en ljus tallrik',
  },
  {
    name: 'Flat white',
    price: 48,
    allergens: ['milk'],
    description: 'Dubbel espresso med silkeslen mjölk. Liten kopp, stor smak.',
    image: 'flat-white',
    alt: 'Flat white i en karamellfärgad kopp',
  },
  {
    name: 'Avokadomacka',
    price: 95,
    allergens: ['wheat'],
    description: 'Rostat surdegsbröd med avokado, citron och en nypa chili.',
    image: 'avokado',
    alt: 'Surdegsmacka med skivad avokado och örter',
  },
] satisfies (MenuItem & { description: string; image: string; alt: string })[];

export const menu: { name: string; items: MenuItem[] }[] = [
  {
    name: 'I koppen',
    items: [
      { name: 'Bryggkaffe', price: 35, allergens: [] },
      { name: 'Espresso', price: 32, allergens: [] },
      favorites[1],
      { name: 'Cappuccino', price: 46, allergens: ['milk'] },
      { name: 'Te', price: 38, allergens: [] },
    ],
  },
  {
    name: 'Från ugnen',
    items: [
      favorites[0],
      { name: 'Kanelbulle', price: 42, allergens: ['wheat', 'milk', 'egg'] },
      { name: 'Smörcroissant', price: 39, allergens: ['wheat', 'milk', 'egg'] },
      { name: 'Chokladkaka', price: 52, allergens: ['wheat', 'milk', 'egg'] },
    ],
  },
  {
    name: 'Något matigare',
    items: [
      favorites[2],
      { name: 'Grillad ostmacka', price: 89, allergens: ['wheat', 'milk'] },
      {
        name: 'Yoghurt med granola',
        price: 65,
        allergens: ['oats', 'milk', 'almond'],
      },
    ],
  },
];
