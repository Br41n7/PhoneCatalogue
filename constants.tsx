
import { Product, CategoryType } from './types';

export const CATALOG: Product[] = [
  // Phones
  {
    id: 'p1',
    name: 'iPhone 15 Pro',
    category: CategoryType.PHONES,
    price: 999,
    description: 'The ultimate iPhone with Titanium design and A17 Pro chip.',
    image: 'https://picsum.photos/seed/iphone/600/600',
    vendor: 'iStore Hub',
    specs: ['Titanium Frame', 'A17 Pro Chip', '48MP Camera']
  },
  {
    id: 'p2',
    name: 'Samsung Galaxy S24 Ultra',
    category: CategoryType.PHONES,
    price: 1199,
    description: 'Epic AI-powered smartphone with 200MP camera and S Pen.',
    image: 'https://picsum.photos/seed/s24/600/600',
    vendor: 'Samsung Galaxy Store',
    specs: ['Snapdragon 8 Gen 3', 'Dynamic AMOLED 2X', 'Built-in S Pen']
  },
  {
    id: 'p3',
    name: 'Google Pixel 8 Pro',
    category: CategoryType.PHONES,
    price: 899,
    description: 'The best Google camera ever with advanced AI photo editing.',
    image: 'https://picsum.photos/seed/pixel8/600/600',
    vendor: 'Google Store',
    specs: ['Google Tensor G3', 'Actua Display', 'Magic Editor']
  },

  // Laptops
  {
    id: 'l1',
    name: 'MacBook Air M3',
    category: CategoryType.LAPTOPS,
    price: 1099,
    description: 'Thin, light, and powerful laptop with the new M3 chip.',
    image: 'https://picsum.photos/seed/macbook/600/600',
    vendor: 'iStore Hub',
    specs: ['M3 Chip', '18h Battery Life', 'Liquid Retina Display']
  },
  {
    id: 'l2',
    name: 'Dell XPS 13',
    category: CategoryType.LAPTOPS,
    price: 1249,
    description: 'Sleek, premium Windows laptop with virtually borderless display.',
    image: 'https://picsum.photos/seed/dell/600/600',
    vendor: 'Dell Official',
    specs: ['Intel Core i7', 'InfinityEdge Display', 'Backlit Keyboard']
  },
  {
    id: 'l3',
    name: 'Razer Blade 14',
    category: CategoryType.LAPTOPS,
    price: 2399,
    description: 'Ultimate portable gaming laptop with NVIDIA RTX graphics.',
    image: 'https://picsum.photos/seed/razer/600/600',
    vendor: 'Razer Global',
    specs: ['AMD Ryzen 9', 'RTX 4070', '240Hz QHD Display']
  },

  // Cosmetics
  {
    id: 'c1',
    name: 'Hydrating Face Serum',
    category: CategoryType.COSMETICS,
    price: 45,
    description: 'Deeply moisturizes and plumps skin for a youthful glow.',
    image: 'https://picsum.photos/seed/serum/600/600',
    vendor: 'Glow Essentials',
    specs: ['Hyaluronic Acid', 'Vitamin B5', 'Paraben Free']
  },
  {
    id: 'c2',
    name: 'Matte Liquid Lipstick',
    category: CategoryType.COSMETICS,
    price: 28,
    description: 'Long-lasting, smudge-proof liquid lipstick in vivid red.',
    image: 'https://picsum.photos/seed/lipstick/600/600',
    vendor: 'Lux Beauty',
    specs: ['12-hour wear', 'Vegan Formula', 'Cruelty Free']
  },
  {
    id: 'c3',
    name: 'Mineral Sunscreen SPF 50',
    category: CategoryType.COSMETICS,
    price: 32,
    description: 'Lightweight, non-greasy protection for all skin types.',
    image: 'https://picsum.photos/seed/sunscreen/600/600',
    vendor: 'Glow Essentials',
    specs: ['Zinc Oxide', 'Reef Safe', 'Fragrance Free']
  },

  // Furniture
  {
    id: 'f1',
    name: 'Velvet Navy Sofa',
    category: CategoryType.FURNITURE,
    price: 1200,
    description: 'Modern 3-seater sofa with premium velvet upholstery.',
    image: 'https://picsum.photos/seed/sofa/600/600',
    vendor: 'Modern Home',
    specs: ['Solid Wood Frame', 'Stain-resistant', 'Gold-plated legs']
  },
  {
    id: 'f2',
    name: 'Oak Dining Table',
    category: CategoryType.FURNITURE,
    price: 850,
    description: 'Minimalist solid oak table for up to 6 people.',
    image: 'https://picsum.photos/seed/table/600/600',
    vendor: 'Timber & Craft',
    specs: ['Ethically Sourced', 'Hand-finished', 'Modular design']
  },
  {
    id: 'f3',
    name: 'Ergonomic Office Chair',
    category: CategoryType.FURNITURE,
    price: 349,
    description: 'Full mesh back support with multi-directional armrests.',
    image: 'https://picsum.photos/seed/chair/600/600',
    vendor: 'Workspace Solutions',
    specs: ['Lumbar Support', 'Adjustable Height', 'Breathable Mesh']
  }
];

export const WHATSAPP_NUMBER = '1234567890'; // Replace with actual vendor number
