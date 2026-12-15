// The four orbit pages, in sliding order.
// To use real photos: drop square images in /public/images and set
// `image: '/images/shop.jpg'` (etc.) plus a short `alt` description.
export const pages = [
  {
    slug: 'shop',
    label: 'Shop',
    href: '/shop',
    image: null,
    alt: 'Placeholder for a Stellar Loop crochet piece for sale',
    // Iridescent chrome tints for this planet's disc and placeholder.
    splotch: ['#22d3ee', '#a78bfa', '#f472b6'],
    photo: ['#f8fafc', '#dbeafe', '#fbcfe8'],
  },
  {
    slug: 'events',
    label: 'Events',
    href: '/events',
    image: null,
    alt: 'Placeholder for Stellar Loop at a market or event',
    splotch: ['#fbbf24', '#f472b6', '#8b5cf6'],
    photo: ['#fffbeb', '#fbcfe8', '#ddd6fe'],
  },
  {
    slug: 'archive',
    label: 'Archive',
    href: '/archive',
    image: null,
    alt: 'Placeholder for a past Stellar Loop crochet collection',
    splotch: ['#60a5fa', '#a78bfa', '#f472b6'],
    photo: ['#eff6ff', '#ddd6fe', '#fbcfe8'],
  },
  {
    slug: 'about',
    label: 'About',
    href: '/about',
    image: null,
    alt: 'Placeholder portrait of Liz, maker of Stellar Loop',
    splotch: ['#facc15', '#fb7185', '#2dd4bf'],
    photo: ['#fffbeb', '#fed7aa', '#ccfbf1'],
  },
];
