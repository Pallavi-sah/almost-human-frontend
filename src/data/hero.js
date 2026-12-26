export const heroStats = [
  { value: '60+', label: 'clients' },
  { value: '50+', label: 'products shipped' },
  { value: '20+', label: 'years building' },
  { value: 'Millions', label: 'of users on products we shaped' },
]

export const clientLogos = [
  { name: 'Apple', src: '/assets/hero2/logo-apple.png', width: 21.7, height: 25.3 },
  { name: 'IKEA', src: '/assets/hero2/logo-ikea.png', width: 41.3, height: 14 },
  { name: 'T-Mobile', src: '/assets/hero2/logo-tmobile.png', width: 85.3, height: 15.3 },
  { name: 'Allegro Pay', src: '/assets/hero2/logo-allegropay.png', width: 66.3, height: 14.7 },
  { name: 'Play', src: '/assets/hero2/logo-play.png', width: 45.3, height: 15 },
  { name: 'Polpharma', src: '/assets/hero2/logo-polpharma.png', width: 76.3, height: 15.7 },
]

// card order as it sits on the ring in the reference
const order = [
  1, 12, 23, 34, 8, 19, 30, 4, 15, 26, 37, 11, 22, 33, 7, 18, 29, 3, 14, 25, 36, 10, 21, 32, 6,
  17, 28, 2, 13, 24, 35, 9, 20, 31, 5, 16, 27,
]

export const heroCards = order.map(
  (n) => `/assets/hero4/card${String(n).padStart(2, '0')}.webp`,
)
