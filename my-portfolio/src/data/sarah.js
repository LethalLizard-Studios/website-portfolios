// Everything shown on Sarah's page lives here. Replace the placeholder text
// with her real details; the page updates automatically.

export const intro = {
  name: 'Sarah Nguyen',
  tagline: 'Computer science student making art, games and design.',
}

export const about = {
  // Put a photo in /public and set e.g. '/sarah-photo.jpg'. Leave empty for a placeholder.
  photo: '/sarah-photos/about.jpg',
  paragraphs: [
    "I'm studying Computer Science at Dalhousie University, and I love work that mixes code with visual design, from a Shopify demo store and promotional graphics to app and game prototypes and character portraits. I'm also part of LethalLizard Studios.",
    'My tools include Procreate, Canva, Figma, DaVinci Resolve, Unity, Blender and React Native. I also speak conversational French (DELF B1) and have basic listening comprehension in Vietnamese.',
  ],
}

// An image of her resume in /public. Set image to '' to hide the section.
export const resume = { image: '/sarah-resume.png', width: 576, height: 613 }

// The Polaroid strip under "About me". Empty the list to hide the section.
export const snapshots = [
  { image: '/sarah-photos/forest-trail.jpg', title: 'Trail running' },
  { image: '/sarah-photos/ski-viewpoint.jpg', title: 'Whistler blue bird!' },
  { image: '/sarah-photos/snow-break.jpg', title: 'Snow break' },
  { image: '/sarah-photos/rocky-lookout.jpg', title: 'Hiked (mostly) up the mountain!' },
]

// Shown in the programming graphic.
export const coding = {
  languages: ['HTML', 'CSS', 'JavaScript', 'SQL', 'Java', 'Python', 'C', 'C#'],
  tools: ['React Native', 'Firebase', 'Git'],
}

// category must be 'Art', 'Games & Apps' or 'Design'.
// image: a file in /public, e.g. '/sarah-piece-1.jpg'. link: optional URL.
export const projects = [
  {
    title: 'Shopify Demo Store',
    category: 'Design',
    description:
      "An animated drop-down search and mobile-only navigation improvements on Shopify's default theme, plus a 3D product feature card made with AI assistance and customized to my design preferences.",
    image: '/sarah-card-store.jpg',
    link: 'https://bready-fresh.myshopify.com/',
    linkNote: 'Store password: dog',
  },
  {
    title: 'Society Promotions',
    category: 'Design',
    description:
      'Promotional and event graphics for the Dalhousie Southeast Asian Nations Society, with every layout built from scratch in Canva, including multi-slide "Country of the Month" carousels.',
    image: '/sarah-card-society.jpg',
    link: '',
  },
  {
    title: 'Personal Closet App',
    category: 'Games & Apps',
    description:
      'A React Native wardrobe app I designed and prototyped, with clothing categories, wear tracking, saved outfits and a "Dress Me" shuffle that skips pieces worn in the last week. Early AI-assisted prototype; I plan to write the code myself.',
    image: '/sarah-card-closet.jpg',
    link: '',
  },
  {
    title: 'Life Sim Game',
    category: 'Games & Apps',
    description:
      'A Unity (C#) prototype. I designed its narrative, relationship and branching decision systems, drew cute-style characters in Procreate, prototyped 3D models in Blender, and built an early gameplay prototype with AI assistance.',
    image: '/sarah-art/char-theo.jpg',
    link: '',
  },
  {
    title: 'Barter App',
    category: 'Games & Apps',
    description:
      'A team class project built in Android Studio. Users post items and negotiate exchanges, with location features, user authentication and an offer system.',
    image: '',
    link: '',
  },
  {
    title: 'Character Portraits',
    category: 'Art',
    description: 'Custom character portraits, from paid commissions to art for friends and art trades.',
    image: '/sarah-art/white-outfit-girl.jpg',
    link: '',
  },
]

// The art gallery. Images live in /public/sarah-art. Only list work as a
// commission if it was paid for.
const art = (file, title, description = '') => ({
  image: `/sarah-art/${file}.jpg`,
  title,
  description,
})

export const artGroups = [
  {
    title: 'Commissions',
    pieces: [
      art('white-outfit-girl', 'Girl in white'),
      art('boop', 'Boop'),
      art('milk-boy-green', 'Milk boy in green'),
      art('milk-boy-purple', 'Milk boy in purple'),
    ],
  },
  {
    title: 'Custom portraits',
    pieces: [
      art('freddie', 'Freddie', 'Made as an art trade.'),
      art('dat-lin', 'Dat Lin'),
      art('couple-hearts', 'Couple with hearts', 'Made for a friend while trying out a new art style.'),
      art('two-girls-stickers', 'Sticker portraits', 'Made for a friend.'),
    ],
  },
  {
    title: 'Life sim game',
    pieces: [
      art('char-theo', 'Theo', 'Character art'),
      art('char-finn', 'Finn', 'Character art'),
      art('char-jasper', 'Jasper', 'Character art'),
      art('bg-sunny-slopes', 'Sunny slopes', 'Background art'),
      art('bg-overcast-runs', 'Overcast runs', 'Background art'),
      art('bg-jump-flag', 'Jump flag', 'Background art'),
      art('bg-lodge-window', 'Lodge window', 'Background art'),
    ],
  },
  {
    title: 'Game jam art',
    pieces: [
      art('anticapytalist', 'Anticapytalist', 'Game jam capsule art'),
      art('title-bubble-away', 'Bubble Away', 'Game jam capsule art'),
      art('calico-kitten', 'Calico kitten', 'Art for Bubble Away'),
      art('title-night-watch', 'Night Watch', 'Game jam capsule art'),
    ],
  },
]

// Phone screenshots of the closet app, taken from its web preview with sample
// clothes. Empty the screens list to hide the section.
export const closetApp = {
  intro:
    'A wardrobe app with a 90s teen movie look: lilac and mint, Polaroid cards and handwritten accents. Shown here as an AI-assisted design prototype with sample pieces.',
  screens: [
    {
      image: '/sarah-closet-1.jpg',
      caption: 'My closet',
      alt: 'Closet screen with search, sorting, category filters and Polaroid-style clothing cards',
    },
    {
      image: '/sarah-closet-2.jpg',
      caption: 'Dress Me',
      alt: 'Dress Me screen showing a shuffled top, with arrows and a lock option',
    },
    {
      image: '/sarah-closet-3.jpg',
      caption: 'Saved outfits',
      alt: 'Outfits screen with two saved looks, each with a wear today button',
    },
  ],
}

// A tall screenshot of the demo store's home page. To update it, replace the
// image in /public. Set image to '' to hide the section.
export const storePreview = {
  image: '/sarah-store-preview.jpg',
  address: 'bready-fresh.myshopify.com',
  url: 'https://bready-fresh.myshopify.com/',
  note: 'Store password: dog',
}

export const instagram = {
  // Full profile link, e.g. 'https://www.instagram.com/her_handle/'
  profileUrl: '',
  // Groups of links to individual public posts or reels, newest first, e.g.
  // 'https://www.instagram.com/p/XXXXXXXXXXX/'
  groups: [
    {
      title: 'Event graphics',
      posts: [
        'https://www.instagram.com/dalsoutheast/p/CzP00gJoNnT/', // Karaoke night, November
        'https://www.instagram.com/dalsoutheast/p/CxDdmO_NQhh/', // Bubble tea chat
        'https://www.instagram.com/dalsoutheast/p/CspS0MKNvCW/', // Elections
        'https://www.instagram.com/p/CpLmNQtJeH7/', // Karaoke night, March
      ],
    },
    {
      title: 'Country of the Month',
      posts: [
        'https://www.instagram.com/dalsoutheast/p/Cq8ZX0PPVGJ/', // Malaysia
        'https://www.instagram.com/p/CoK1Y8sIzgy/', // Philippines
        'https://www.instagram.com/p/Clj1hH-pD-P/', // Laos
      ],
    },
  ],
}
