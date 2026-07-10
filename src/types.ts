export interface BusinessDivision {
  id: string;
  title: string;
  description: string;
  subheading: string;
  accent: 'gold' | 'cyan' | 'amber';
  features: string[];
}

export interface StatItem {
  id?: string;
  value: string;
  label: string;
  description: string;
}

export interface Milestone {
  id?: string;
  year: string;
  title: string;
  description: string;
  details: string;
}

export interface Testimonial {
  id?: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarLetter: string;
}

export const DIVISIONS: BusinessDivision[] = [
  {
    id: 'group',
    title: 'Albarka Group',
    subheading: 'Visionary Infrastructure',
    description: 'The foundation of our multi-sector global network. Overseeing elite portfolios, real estate ventures, and premium operations across international boundaries with pristine leadership.',
    accent: 'gold',
    features: ['Strategic Leadership', 'Global Expansion', 'Uncompromising Integrity']
  },
  {
    id: 'trading',
    title: 'Albarka Trading',
    subheading: 'Elite Commodity Logistics',
    description: 'Engineered high-value global supply networks and elite commercial asset distribution. Bridging international markets through precision trading, custom supply chains, and absolute reliability.',
    accent: 'cyan',
    features: ['Commodity Optimization', 'Direct Supply Corridors', 'Bespoke Trade Solutions']
  },
  {
    id: 'capital',
    title: 'Albarka Capital',
    subheading: 'Generational Investment',
    description: 'Pioneering venture capital, Private Equity, and customized asset management portfolios. Cultivating high-growth projects, premium tech ventures, and modern sustainable developments.',
    accent: 'amber',
    features: ['Venture Incubation', 'Strategic Acquisitions', 'Wealth Preservation']
  }
];

export const STATS: StatItem[] = [
  { value: '15+', label: 'Years Experience', description: 'Over a decade of absolute leadership' },
  { value: '120+', label: 'Projects Completed', description: 'Premium physical and digital developments' },
  { value: '40+', label: 'Global Partners', description: 'Aligned institutional networks worldwide' },
  { value: '100%', label: 'Commitment', description: 'Dedicated to exceptional craftsmanship' }
];

export const TIMELINE: Milestone[] = [
  {
    year: '2011',
    title: 'Inception of Albarka',
    description: 'Founded with a singular mission to build a premium institutional legacy.',
    details: 'Initiated elite consulting structures and early real estate networks, prioritizing lasting value and high-trust foundations.'
  },
  {
    year: '2015',
    title: 'Commercial Expansion',
    description: 'Launched Albarka Trading to synchronize supply lines.',
    details: 'Expanded operational wings to global supply chains, establishing merchant structures and high-value physical asset logistics.'
  },
  {
    year: '2019',
    title: 'Financial Sovereignty',
    description: 'Formed Albarka Capital to seed tomorrow’s ventures.',
    details: 'Inaugurated dedicated investment pools focusing on real estate development, private equity, and deep tech incubation.'
  },
  {
    year: '2023',
    title: 'Global Consolidation',
    description: 'Unified our ventures under Albarka Collection.',
    details: 'Merged multiple international operations under a luxury branding ecosystem, setting our signature standards for global excellence.'
  },
  {
    year: '2026',
    title: 'The Futuristic Frontier',
    description: 'Integrating Generative WebGL & Cyber-Physical design.',
    details: 'Exploring futuristic luxury capsules, high-end visual computing solutions, and decentralized private equity assets.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "The depth of elegance and uncompromising dedication to luxury engineering makes Albarka Collection an unrivaled legacy partner. Their vision transcends standard business models.",
    author: "Lord Sterling",
    role: "Principal Investor",
    company: "Sterling Holding Group",
    avatarLetter: "S"
  },
  {
    quote: "Albarka's capital strategy combined with their trading efficiency has transformed our supply ecosystems globally. They are responsive, highly innovative, and absolutely pristine in execution.",
    author: "Elena Rostova",
    role: "CEO",
    company: "Veloq International",
    avatarLetter: "R"
  },
  {
    quote: "Entering the Albarka universe feels like witnessing the future of premium institutional craftsmanship. They deliver an interactive luxury environment that is completely unique.",
    author: "Marcus Vance",
    role: "Director of Asset Allocation",
    company: "Sterling & Vance Capital",
    avatarLetter: "V"
  }
];

export interface Product {
  id: string;
  name: string;
  category: 'textiles' | 'apparel' | 'home' | 'luggage' | 'rugs';
  priceNaira: number;
  description: string;
  features: string[];
  imageUrl: string;
  highlight?: string;
}

export const PRODUCTS_DATA: Product[] = [
  // Luggage
  {
    id: 'lug-01',
    name: 'Terminus Artisan Leather Weekender Duffel',
    category: 'luggage',
    priceNaira: 38000,
    description: 'Premium handcrafted genuine leather duffel bag, sourced from local tanneries in Jos and hand-stitched by skilled leather artisans near Terminus. Features durable brass buckles and a heavy-duty fabric lining.',
    features: ['100% locally-sourced genuine leather', 'Hand-stitched reinforced seams', 'Spacious interior for weekend travel'],
    imageUrl: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=600&q=80',
    highlight: 'Jos Handcrafted Leather'
  },
  {
    id: 'lug-02',
    name: 'Riyom Rock Expedition Canvas Backpack',
    category: 'luggage',
    priceNaira: 24000,
    description: 'Rugged, water-resistant waxed canvas travel backpack with rustic leather trim, engineered for hiking around Riyom Rocks and exploring the scenic Plateau highlands.',
    features: ['Thick, weather-resistant outer canvas', 'Comfortable padded shoulder straps', 'Solid brass antique-style hardware'],
    imageUrl: 'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=600&q=80',
    highlight: 'Adventure Pack'
  },
  // Textiles
  {
    id: 'tex-01',
    name: 'Sovereign Jos Hand-Loomed Traditional Fabric',
    category: 'textiles',
    priceNaira: 28000,
    description: 'Traditional hand-loomed Plateau textile bundle, masterfully woven by local community weavers using premium threads. Features beautiful patterns perfect for custom traditional attire.',
    features: ['Combed soft cotton thread blend', 'Authentic hand-woven loom texture', 'Generous 5-yard standard cut bundle'],
    imageUrl: 'https://images.unsplash.com/photo-1584290862277-4ee340d4a2be?auto=format&fit=crop&w=600&q=80',
    highlight: 'Local Heritage'
  },
  {
    id: 'tex-02',
    name: 'Plateau Fine Cotton Jacquard Kaftan Fabric',
    category: 'textiles',
    priceNaira: 18500,
    description: 'Soft and durable self-patterned cotton jacquard fabric, ideal for tailored kaftans. Lightweight yet offering perfect structure for the unique Plateau climate.',
    features: ['100% premium mercerized cotton', 'Highly breathable and easy to wear', 'Sophisticated woven-in geometric patterns'],
    imageUrl: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80'
  },
  // Home & Bedding
  {
    id: 'home-01',
    name: 'Shere Hills Heavyweight Harmattan Blanket',
    category: 'home',
    priceNaira: 22000,
    description: 'An exceptionally thick and warm wool-blend blanket woven specifically to insulate against the chilly Jos Harmattan winds. Elegant check pattern with soft frayed edges.',
    features: ['Heavyweight insulation against high-altitude cold', 'Soft, scratch-free cotton-wool blend', 'Extra-large sizing to cover any master bed'],
    imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80',
    highlight: 'Harmattan Special'
  },
  {
    id: 'home-02',
    name: 'Rayfield Resort Quilted Bedrunner Set',
    category: 'home',
    priceNaira: 25000,
    description: 'Insulating quilted bedspread set complete with matching decorative pillow slips, featuring calming deep color tones inspired by the peaceful waters of Rayfield Resort.',
    features: ['Double-sided soft microfiber finish', 'Includes runner and two square pillow cases', 'Durable stitching that retains plushness after washing'],
    imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80'
  },
  // Kids Apparel
  {
    id: 'app-01',
    name: 'Plateau Fleece Hooded Kids Jogger Set',
    category: 'apparel',
    priceNaira: 19500,
    description: 'Comfy high-altitude kids playwear set made of thick organic cotton fleece. Features a warm hoodie and sporty ribbed joggers to protect children from the cool Jos mountain breeze.',
    features: ['Super soft brushed fleece lining', 'Ribbed cuffs that lock in body heat', 'GOTS certified organic cotton blend'],
    imageUrl: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=600&q=80',
    highlight: 'Cozy Mountain Kids'
  },
  {
    id: 'app-02',
    name: 'Vom Valley Hand-Knitted Cable Sweater',
    category: 'apparel',
    priceNaira: 16000,
    description: 'Classic heavy cable-knit sweater made from locally sourced premium yarn in Vom Valley. Provides exceptional warmth and a relaxed, timeless unisex fit.',
    features: ['Thick, insulating heavy yarn', 'Cozy ribbed neckline and wrist cuffs', 'Perfect for cold Plateau mornings'],
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80'
  },
  // Rugs
  {
    id: 'rug-01',
    name: 'Miango Hand-Woven Heritage Area Rug',
    category: 'rugs',
    priceNaira: 32000,
    description: 'A beautifully thick and dense floor rug featuring traditional geometric patterns hand-woven by the weavers of Miango. Adds rich cultural warmth to living spaces.',
    features: ['High-density durable wool-blend weave', 'Stain-resistant and highly resilient floor fiber', 'Authentic regional design motif'],
    imageUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80',
    highlight: 'Miango Heritage Craft'
  }
];

