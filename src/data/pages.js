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
    // Blurry splotch colors for this planet (slightly different from the
    // background, but in the same family as the Instagram palette).
    splotch: ['#2ec4b6', '#c77dff', '#ffe8d6'],
    photo: ['#fff7ed', '#ffd6a5', '#ff8fab'],
  },
  {
    slug: 'events',
    label: 'Events',
    href: '/events',
    image: null,
    alt: 'Placeholder for Stellar Loop at a market or event',
    splotch: ['#ff9e00', '#ff4fa3', '#7b2ff7'],
    photo: ['#fff0f6', '#ffc2dd', '#cdb4ff'],
  },
  {
    slug: 'archive',
    label: 'Archive',
    href: '/archive',
    image: null,
    alt: 'Placeholder for a past Stellar Loop crochet collection',
    splotch: ['#4361ee', '#c77dff', '#ff9eb5'],
    photo: ['#eef2ff', '#c7ccff', '#ffb3c6'],
  },
  {
    slug: 'about',
    label: 'About',
    href: '/about',
    image: null,
    alt: 'Placeholder portrait of Liz, maker of Stellar Loop',
    splotch: ['#ffd60a', '#fb5607', '#9d4edd'],
    photo: ['#fff8e6', '#ffe29a', '#ff9e7d'],
  },
];
