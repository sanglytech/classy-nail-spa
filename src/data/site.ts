// Everything about the salon that is not a price: contact details, hours, links and photographs.
// Edit here and the whole page follows.

export const site = {
  name: 'Classy Nails & Spa',
  since: 2009,
  phone: '(706) 569-6566',
  phoneHref: 'tel:+17065696566',
  street: '6361 Talokas Lane, Suite D250',
  city: 'Columbus, GA 31909',
  booking: 'https://www.rewanow.com/scheduler/s/5314530086223872',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=Classy+Nails+and+Spa%2C+6361+Talokas+Ln+D250%2C+Columbus%2C+GA+31909',
  social: [
    { name: 'Instagram', href: 'https://www.instagram.com/classy_nails_and_spa_/' },
    { name: 'Facebook', href: 'https://www.facebook.com/classynailsandspacolumbus/' },
    { name: 'Yelp', href: 'https://www.yelp.com/biz/classy-nails-and-spa-columbus' },
    { name: 'Google', href: 'https://www.google.com/search?q=Classy+Nails+%26+Spa+31909' },
  ],
};

// Opening hours in minutes after midnight, salon time (America/New_York). Index 0 is Sunday.
export const hours = [
  { day: 'Sunday', open: 12 * 60, close: 17 * 60 },
  { day: 'Monday', open: 9 * 60 + 30, close: 19 * 60 },
  { day: 'Tuesday', open: 9 * 60 + 30, close: 19 * 60 },
  { day: 'Wednesday', open: 9 * 60 + 30, close: 19 * 60 },
  { day: 'Thursday', open: 9 * 60 + 30, close: 19 * 60 },
  { day: 'Friday', open: 9 * 60 + 30, close: 19 * 60 },
  { day: 'Saturday', open: 9 * 60 + 30, close: 19 * 60 },
];

// The same hours as people read them. `on` lists the weekdays each row covers (0 is Sunday), so today's row can be marked.
export const hoursText = [
  { days: 'Mon – Sat', time: '9:30 AM – 7:00 PM', on: [1, 2, 3, 4, 5, 6] },
  { days: 'Sunday', time: '12:00 PM – 5:00 PM', on: [0] },
];

// The salon's own photographs. They are still served from the current site's storage;
// copy them into /public/photos and change this one line to '/photos/' to host them here.
const base = 'https://pub-c345054bef6b4004b7bbaae4aa337f2c.r2.dev/1471-2773/page/';

export type Photo = { src: string; w: number; h: number; alt: string };
const photo = (file: string, w: number, h: number, alt: string): Photo => ({ src: base + file, w, h, alt });

export const photos = {
  storefront: photo(
    'gallery-Classy-Nails-Spa-top-rated-nail-salon-in-Columbus-GA-31909-No-26-37.jpeg', 1200, 900,
    'The Classy Nails & Spa storefront, red letters over the glass doors',
  ),
  roomTall: photo(
    'gallery-Classy-Nails-Spa-top-rated-nail-salon-in-Columbus-GA-31909-No-10-37.jpeg', 480, 640,
    'Inside the salon: a black chandelier over rows of manicure tables and pedicure chairs',
  ),
  roomWide: photo(
    'gallery-Classy-Nails-Spa-top-rated-nail-salon-in-Columbus-GA-31909-No-9-37.jpeg', 640, 480,
    'The salon ceiling, lit blue around a chandelier',
  ),
  n1: photo('gallery-Classy-Nails-_-Spa-_-Nail-salon-Columbus-GA-31909_10-11.jpeg', 881, 881, ''),
  n2: photo('gallery-Classy-Nails-Spa-Nail-salon-Columbus-GA-31909-83s-11.jpeg', 1280, 1280, ''),
  n3: photo('gallery-Classy-Nails-Spa-Nail-salon-Columbus-GA-31909_2-rqs-11.jpeg', 1200, 1200, ''),
  n4: photo('gallery-Classy-Nails-Spa-Nail-salon-Columbus-GA-31909-pk3-11.jpeg', 1284, 1284, ''),
  n5: photo('gallery-classy-nails-spa-nail-salon-columbus-ga-31909-4-11.jpeg', 1200, 1200, ''),
  n6: photo('gallery-Classy-Nails-Spa-Columbus-GA-31909_4-11.jpeg', 1200, 1200, ''),
  n7: photo('gallery-Classy-Nails-Spa-top-rated-nail-salon-in-Columbus-GA-31909-No-16-11.jpeg', 1200, 1200, ''),
  n8: photo('gallery-Classy-Nails-and-Spa-6361-Talokas-Ln-D250-Columbus-GA-31909_3-vnn-11.jpeg', 1200, 1200, ''),
  n9: photo('gallery-Classy-Nails-Spa-Nail-salon-Columbus-GA-31909_4-koo-11.jpeg', 1200, 1200, ''),
};
