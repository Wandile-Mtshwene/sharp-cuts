import type { Service } from '@/types/service'

export const services: Service[] = [
  // Haircuts
  {
    id: 'classic-haircut',
    category: 'Haircuts',
    name: 'Classic Haircut',
    description: 'A timeless cut tailored to your style, finished with a clean trim.',
    duration: '30 min',
    price: 120,
  },
  {
    id: 'skin-fade',
    category: 'Haircuts',
    name: 'Skin Fade',
    description: 'Precision skin fade with razor-sharp blending and clean lines.',
    duration: '45 min',
    price: 150,
    popular: true,
  },
  {
    id: 'afro-trim-shape',
    category: 'Haircuts',
    name: 'Afro Trim & Shape-Up',
    description: 'Expert shaping and trimming designed for natural afro textures.',
    duration: '40 min',
    price: 140,
  },
  {
    id: 'buzz-cut',
    category: 'Haircuts',
    name: 'Buzz Cut',
    description: 'Quick, clean, all-over buzz with clipper guard of your choice.',
    duration: '20 min',
    price: 90,
  },

  // Beard & Shave
  {
    id: 'beard-trim-shape',
    category: 'Beard & Shave',
    name: 'Beard Trim & Shape',
    description: 'Sharpen up your beard line with precision trimming and shaping.',
    duration: '20 min',
    price: 80,
    popular: true,
  },
  {
    id: 'hot-towel-shave',
    category: 'Beard & Shave',
    name: 'Hot Towel Shave',
    description: 'Traditional straight-razor shave finished with a hot towel treatment.',
    duration: '30 min',
    price: 130,
  },
  {
    id: 'beard-sculpting',
    category: 'Beard & Shave',
    name: 'Beard Sculpting & Design',
    description: 'Custom beard styling with detailed line work and definition.',
    duration: '25 min',
    price: 100,
  },
  {
    id: 'lineup',
    category: 'Beard & Shave',
    name: 'Lineup (Edge Up)',
    description: 'Clean up your hairline and edges between full cuts.',
    duration: '15 min',
    price: 50,
  },

  // Combos
  {
    id: 'cut-beard-combo',
    category: 'Combos',
    name: 'Cut & Beard Combo',
    description: 'Full haircut plus beard trim in one seamless session.',
    duration: '60 min',
    price: 200,
    popular: true,
  },
  {
    id: 'full-service',
    category: 'Combos',
    name: 'The Full Service',
    description: 'Haircut, beard sculpt, and hot towel shave — the complete package.',
    duration: '75 min',
    price: 280,
  },
  {
    id: 'father-son-combo',
    category: 'Combos',
    name: 'Father & Son Combo',
    description: 'A fresh cut for dad and a fresh cut for the little one, back to back.',
    duration: '50 min',
    price: 180,
  },

  // Kids
  {
    id: 'kids-cut',
    category: 'Kids',
    name: 'Kids Cut (Under 12)',
    description: 'Patient, friendly cuts for our youngest clients.',
    duration: '25 min',
    price: 90,
  },
  {
    id: 'kids-skin-fade',
    category: 'Kids',
    name: 'Kids Skin Fade',
    description: 'Sharp fades for the little ones who like to look fresh too.',
    duration: '30 min',
    price: 110,
  },

  // Extras
  {
    id: 'hair-wash-style',
    category: 'Extras',
    name: 'Hair Wash & Style',
    description: 'Refreshing wash and blow-dry finish.',
    duration: '10 min',
    price: 40,
  },
  {
    id: 'hair-color-design',
    category: 'Extras',
    name: 'Hair Color / Design',
    description: 'Custom color work or line art design detailing.',
    duration: '45 min',
    price: 150,
  },
  {
    id: 'eyebrow-trim',
    category: 'Extras',
    name: 'Eyebrow Trim',
    description: 'Quick tidy-up for clean, defined brows.',
    duration: '10 min',
    price: 30,
  },
  {
    id: 'hot-towel-addon',
    category: 'Extras',
    name: 'Hot Towel Add-On',
    description: 'Add a relaxing hot towel finish to any haircut.',
    duration: '10 min',
    price: 30,
  },
]

export const serviceCategories = [
  'Haircuts',
  'Beard & Shave',
  'Combos',
  'Kids',
  'Extras',
] as const
