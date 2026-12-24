// The price list. Change a price here and the page, the running total and the tally names all follow.
// `plus: true` shows the price as "$20+" and makes the running total read "from".
// `full` is the name used in the running total when the short name needs its group to make sense.

export type Item = { id: string; name: string; price: number; plus?: boolean; note?: string; full?: string };
export type Group = { id: string; name: string; short: string; intro?: string; items: Item[] };
export type Tier = { id: string; name: string; minutes: number; price: number; includes: string; scents?: string };

const scents = {
  mint: 'One Mint Julep, Orange Colored Sky, Lavender Haze or Mystique',
  orchard: 'avocado, sweet orange, jasmine, lavender, milk and honey, mint and eucalyptus, lemon and lemongrass, or wine',
  bloom: 'cucumber bloom, mango and orange, jasmine, lavender, cherry blossom, rose, tropical, or green tea and ginger',
  gold: 'Tropical Garden, Infinity Gold, Lavender Dream or Billionaire',
};

// The six pedicures, shortest to longest.
export const pedicures: Tier[] = [
  {
    id: 'pedi-express', name: 'Express', minutes: 30, price: 37,
    includes:
      'Refreshing foot soak, nail trimming, shaping and cuticle grooming, callus removal and sugar scrub, a light foot massage with a hot towel, and regular polish.',
  },
  {
    id: 'pedi-dream', name: 'Dream', minutes: 35, price: 45,
    includes:
      'Refreshing foot soak with a bath fizz tablet, nail trimming, shaping and cuticle grooming, callus removal and sugar scrub, cooling mask and hot towels, an extended foot massage, and regular polish.',
  },
  {
    id: 'pedi-hot-stone', name: 'Hot stone', minutes: 45, price: 55,
    includes:
      'Refreshing foot soak in your choice of scent, nail trimming, shaping and cuticle grooming, callus removal, collagen purifying sugar scrub, hot stone massage, collagen nourishing mask and hot towels, collagen lotion with an extended foot massage, and regular polish.',
    scents: scents.mint,
  },
  {
    id: 'pedi-collagen', name: 'Collagen', minutes: 50, price: 65,
    includes:
      'Refreshing foot soak in your choice of scent, nail trimming, shaping and cuticle grooming, callus removal, collagen purifying sugar scrub, hot stone massage, collagen nourishing mask and hot towels, collagen lotion with an extended foot massage, and regular polish.',
    scents: scents.orchard,
  },
  {
    id: 'pedi-luxury', name: 'Luxury', minutes: 55, price: 75,
    includes:
      'Refreshing foot soak in your choice of scent, steamer machine treatment, nail trimming, shaping and cuticle grooming, callus removal, collagen purifying sugar scrub, hot stone massage, collagen nourishing mask and hot towels, collagen lotion with an extended foot massage, and regular polish.',
    scents: scents.bloom,
  },
  {
    id: 'pedi-royal', name: 'Royal', minutes: 60, price: 90,
    includes:
      'Refreshing foot soak in your choice of scent, steamer machine treatment, nail trimming, shaping and cuticle grooming, callus removal, collagen purifying sugar scrub, hot stone massage, collagen nourishing mask and hot towels, collagen lotion with an extended foot massage, massage gun, paraffin wax, and regular polish.',
    scents: scents.gold,
  },
];

export const groups: Group[] = [
  {
    id: 'manicure',
    name: 'Manicure',
    short: 'manicure',
    intro: 'Every manicure starts with nail trimming, shaping and cuticle grooming, and ends with regular polish.',
    items: [
      { id: 'mani-express', name: 'Express', full: 'Express manicure', price: 20, note: 'A light hand massage' },
      { id: 'mani-dream', name: 'Dream', full: 'Dream manicure', price: 30, note: 'Sugar scrub, hot towels and a light hand massage' },
      {
        id: 'mani-collagen', name: 'Collagen', full: 'Collagen manicure', price: 40,
        note: `Collagen purifying sugar scrub, collagen nourishing mask and hot towels, and a light hand massage. Scents: ${scents.mint}`,
      },
      {
        id: 'mani-hot-stone', name: 'Hot stone', full: 'Hot stone manicure', price: 50,
        note: `Collagen purifying sugar scrub, hot stone massage, collagen nourishing mask and hot towels, and an extended hand massage. Scents: ${scents.orchard}`,
      },
      {
        id: 'mani-royal', name: 'Royal', full: 'Royal manicure', price: 60,
        note: `Collagen purifying sugar scrub, hot stone massage, collagen nourishing mask and hot towels, an extended hand massage and paraffin wax. Scents: ${scents.gold}`,
      },
      { id: 'mani-gel', name: 'Gel color', full: 'Gel color, manicure', price: 20, note: 'Added to any manicure. No charge for take off' },
    ],
  },
  {
    id: 'manicure-extras',
    name: 'Manicure extras',
    short: 'manicure',
    items: [
      { id: 'mx-design', name: 'Nail design', price: 8, plus: true },
      { id: 'mx-french', name: 'French or American tip', price: 8, plus: true },
      { id: 'mx-chrome', name: 'Chrome or cat eye', price: 15, plus: true },
      { id: 'mx-ombre', name: 'Ombre', price: 15, plus: true },
      { id: 'mx-colors', name: 'Multiple colors', price: 5, plus: true, note: 'Five or more' },
      { id: 'mx-paraffin', name: 'Paraffin wax', price: 10, plus: true },
      { id: 'mx-trim', name: 'Nail trimming only', price: 10, plus: true },
      { id: 'mx-buff', name: 'Shining buff', price: 3, plus: true },
    ],
  },
  {
    id: 'pedicure-extras',
    name: 'Pedicure extras',
    short: 'pedicure',
    items: [
      { id: 'px-gel', name: 'Gel color', price: 20, note: 'Added to any pedicure. No charge for take off' },
      { id: 'px-massage-15', name: 'Foot massage, 15 minutes', full: 'Foot massage, 15 minutes', price: 25 },
      { id: 'px-massage-30', name: 'Foot massage, 30 minutes', full: 'Foot massage, 30 minutes', price: 50 },
      { id: 'px-design', name: 'Nail design', price: 8, plus: true },
      { id: 'px-french', name: 'French or American tip', price: 8, plus: true },
      { id: 'px-paraffin', name: 'Paraffin wax', price: 10, plus: true },
      { id: 'px-stones', name: 'Hot stones', price: 10, plus: true },
      { id: 'px-trim', name: 'Nail trimming only', price: 10, plus: true },
      { id: 'px-buff', name: 'Shining buff', price: 3, plus: true },
      { id: 'px-acrylic-2', name: 'Acrylic on two toes', full: 'Acrylic on two toes', price: 15, plus: true },
      { id: 'px-acrylic-all', name: 'Acrylic on all toes', full: 'Acrylic on all toes', price: 45, plus: true },
      { id: 'px-removal-2', name: 'Acrylic removal, two toes', full: 'Acrylic removal, two toes', price: 10, plus: true },
      { id: 'px-removal-all', name: 'Acrylic removal, all toes', full: 'Acrylic removal, all toes', price: 20, plus: true },
    ],
  },
  {
    id: 'kids',
    name: 'Kids, under 10',
    short: 'kids',
    items: [
      { id: 'kid-mani', name: 'Manicure', price: 15 },
      { id: 'kid-pedi', name: 'Pedicure', price: 25 },
      { id: 'kid-both', name: 'Mani and pedi', price: 40 },
      { id: 'kid-soak', name: 'Soak only', price: 12 },
      { id: 'kid-soak-polish', name: 'Soak with regular polish', price: 18 },
      { id: 'kid-change', name: 'Polish change, regular polish', price: 10 },
      { id: 'kid-change-gel', name: 'Polish change, gel polish', price: 15 },
      { id: 'kid-french', name: 'French tip', price: 6 },
      { id: 'kid-dots', name: 'Polka dots', price: 6 },
      { id: 'kid-colors', name: 'Multiple colors', price: 5, plus: true, note: 'Five or more' },
      { id: 'kid-design', name: 'Design', price: 8, plus: true },
    ],
  },
  {
    id: 'acrylic',
    name: 'Acrylic nails',
    short: 'acrylic',
    intro: 'Liquid acrylic and acrylic powder combined into a hardened layer that fits over your natural nail.',
    items: [
      { id: 'acr-full', name: 'Full set', price: 55 },
      { id: 'acr-fill', name: 'Fill-in', price: 45 },
      { id: 'acr-pink-white', name: 'Pink and white', price: 63 },
      { id: 'acr-ombre', name: 'Ombre', price: 65 },
      { id: 'acr-new', name: 'Take off with a new set', price: 60 },
    ],
  },
  {
    id: 'dipping',
    name: 'Dipping powder',
    short: 'dip',
    intro:
      'The durability of acrylic with a lightweight feel, using colored powder and activator liquids rather than liquid monomer or a lamp.',
    items: [
      { id: 'dip-natural', name: 'Dip on natural nails', full: 'Dip on natural nails', price: 45 },
      { id: 'dip-tips', name: 'Dip with tips', full: 'Dip with tips', price: 55 },
      { id: 'dip-take-off', name: 'Dip with take off', full: 'Dip with take off', price: 50 },
      { id: 'dip-pink-white', name: 'Dip pink and white', full: 'Dip pink and white', price: 55 },
      { id: 'dip-ombre', name: 'Dip ombre', full: 'Dip ombre', price: 60 },
    ],
  },
  {
    id: 'builder-gel',
    name: 'Builder gel and tap gel',
    short: 'builder gel',
    intro: 'A thicker, self-leveling gel cured under a lamp, used to strengthen natural nails, smooth out ridges or add length.',
    items: [
      { id: 'bg-set', name: 'Set', price: 60 },
      { id: 'bg-fill', name: 'Fill-in', price: 50 },
      { id: 'bg-new', name: 'Take off with a new set', price: 65 },
    ],
  },
  {
    id: 'gel-x',
    name: 'Gel X',
    short: 'Gel X',
    intro: 'A soft gel extension system: pre-shaped, full-coverage gel tips cured onto your natural nails with bonding gel.',
    items: [
      { id: 'gx-full', name: 'Full set', price: 60 },
      { id: 'gx-fill', name: 'Fill-in with builder gel', price: 50 },
      { id: 'gx-new', name: 'Take off with a new set', price: 65 },
    ],
  },
  {
    id: 'gel-polish',
    name: 'Gel polish and shellac',
    short: 'gel polish',
    intro: 'Long-lasting nail color that cures under a UV or LED lamp.',
    items: [
      { id: 'gp-polish', name: 'Gel polish on hands or feet', full: 'Gel polish on hands or feet', price: 25 },
      { id: 'gp-take-off', name: 'Take off and gel polish', full: 'Take off and gel polish', price: 30 },
      { id: 'gp-soak', name: 'Gel soak off', full: 'Gel soak off', price: 10 },
    ],
  },
  {
    id: 'enhancement-extras',
    name: 'Enhancement extras',
    short: 'enhancement',
    intro: 'For acrylic, dip, builder gel and Gel X. No charge for square, round or square round.',
    items: [
      { id: 'ex-shape', name: 'Shape or length', price: 5, plus: true },
      { id: 'ex-design', name: 'Nail design', price: 8, plus: true },
      { id: 'ex-french', name: 'French or American tip', price: 8, plus: true },
      { id: 'ex-chrome', name: 'Chrome or cat eye', price: 15, plus: true },
      { id: 'ex-manicure', name: 'Plus manicure', full: 'Manicure with an enhancement', price: 10, plus: true },
      { id: 'ex-take-off', name: 'Take off only', price: 15, plus: true },
      { id: 'ex-repair', name: 'Nail repair', full: 'Nail repair', price: 5, plus: true },
    ],
  },
];

// Waxing, priced per area.
export const waxing: Item[] = [
  { id: 'wax-eyebrows', name: 'Eyebrows', price: 12 },
  { id: 'wax-lip', name: 'Lip', price: 8 },
  { id: 'wax-eyebrows-lip', name: 'Eyebrows and lip', price: 20 },
  { id: 'wax-chin', name: 'Chin', price: 15, plus: true },
  { id: 'wax-sideburns', name: 'Sideburns', price: 15 },
  { id: 'wax-forehead', name: 'Forehead', price: 12 },
  { id: 'wax-face', name: 'Full face', price: 40 },
  { id: 'wax-underarms', name: 'Underarms', price: 20 },
  { id: 'wax-half-arms', name: 'Half arms', price: 30 },
  { id: 'wax-full-arms', name: 'Full arms', price: 45 },
  { id: 'wax-half-legs', name: 'Half legs', price: 40 },
  { id: 'wax-full-legs', name: 'Full legs', price: 65 },
  { id: 'wax-bikini', name: 'Bikini', price: 40 },
  { id: 'wax-brazilian', name: 'Brazilian', price: 65 },
  { id: 'wax-back', name: 'Back', price: 55 },
  { id: 'wax-chest', name: 'Chest', price: 45 },
];

export const money = (item: { price: number; plus?: boolean }) => `$${item.price}${item.plus ? '+' : ''}`;
