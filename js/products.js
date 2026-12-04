/* Peak & Wave - Sample Products Data */
const products = [
  {
    id: 'p1',
    name: { en: 'Atlas Trail Backpack 45L', fr: 'Sac à dos Atlas Trail 45L', ar: 'حقيبة ظهر أطلس تريل 45 لتر' },
    price: 129.00,
    originalPrice: 159.00,
    category: 'hiking',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
      'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=600&q=80'
    ],
    description: {
      en: 'Durable, lightweight backpack designed for multi-day treks in the Atlas Mountains. Features ventilated back panel and multiple attachment points.',
      fr: 'Sac à dos durable et léger conçu pour les treks de plusieurs jours dans l\'Atlas. Panneau dorsal ventilé et multiples points d\'attache.',
      ar: 'حقيبة ظهر متينة وخفيفة مصممة لرحلات التريكنج متعددة الأيام في جبال الأطلس.'
    },
    specs: { weight: '1.4 kg', capacity: '45L', material: 'Ripstop Nylon' },
    featured: true,
    new: false
  },
  {
    id: 'p2',
    name: { en: 'Sahara Lightweight Tent 2P', fr: 'Tente Sahara Légère 2P', ar: 'خيمة صحراء خفيفة لشخصين' },
    price: 189.00,
    originalPrice: null,
    category: 'camping',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80'],
    description: {
      en: 'Ultra-light 2-person tent perfect for desert camping. Excellent ventilation and UV protection.',
      fr: 'Tente ultra-légère 2 personnes idéale pour le camping désertique. Excellente ventilation et protection UV.',
      ar: 'خيمة فائقة الخفة لشخصين مثالية للتخييم في الصحراء.'
    },
    specs: { weight: '2.1 kg', capacity: '2 persons', material: 'Siliconized Nylon' },
    featured: true,
    new: true
  },
  {
    id: 'p3',
    name: { en: 'Wave Softshell Jacket', fr: 'Veste Softshell Wave', ar: 'سترة سوفت شيل ويف' },
    price: 98.00,
    originalPrice: 120.00,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80'],
    description: {
      en: 'Wind and water resistant softshell ideal for coastal hikes and mountain trails.',
      fr: 'Softshell résistant au vent et à l\'eau, idéal pour les randonnées côtières et de montagne.',
      ar: 'سترة سوفت شيل مقاومة للرياح والماء مثالية للمشي على الساحل والجبال.'
    },
    specs: { weight: '480 g', material: 'Polyester Softshell', sizes: 'S-XXL' },
    featured: true,
    new: false
  },
  {
    id: 'p4',
    name: { en: 'Peak Stainless Bottle 750ml', fr: 'Bouteille Peak Inox 750ml', ar: 'زجاجة بيك ستانلس 750 مل' },
    price: 32.00,
    originalPrice: null,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80'],
    description: {
      en: 'Insulated stainless steel bottle that keeps drinks cold for 24h or hot for 12h.',
      fr: 'Bouteille isotherme en acier inoxydable qui garde les boissons froides 24h ou chaudes 12h.',
      ar: 'زجاجة ستانلس معزولة تحافظ على البرودة 24 ساعة أو الحرارة 12 ساعة.'
    },
    specs: { capacity: '750 ml', material: '18/8 Stainless Steel' },
    featured: false,
    new: true
  },
  {
    id: 'p5',
    name: { en: 'Ocean Dry Bag 20L', fr: 'Sac Étanche Ocean 20L', ar: 'حقيبة جافة محيط 20 لتر' },
    price: 45.00,
    originalPrice: 55.00,
    category: 'water',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80'],
    description: {
      en: 'Fully waterproof roll-top dry bag for kayaking, surfing and beach adventures.',
      fr: 'Sac étanche à enroulement pour kayak, surf et aventures balnéaires.',
      ar: 'حقيبة جافة مقاومة للماء بالكامل لمغامرات الكاياك والركوب على الأمواج.'
    },
    specs: { capacity: '20L', material: 'PVC Tarpaulin' },
    featured: false,
    new: false
  },
  {
    id: 'p6',
    name: { en: 'Trail Headlamp 400lm', fr: 'Lampe Frontale Trail 400lm', ar: 'مصباح رأس تريل 400 لومن' },
    price: 39.00,
    originalPrice: null,
    category: 'safety',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80'],
    description: {
      en: 'Rechargeable headlamp with 400 lumens, red light mode and 30h battery life.',
      fr: 'Lampe frontale rechargeable 400 lumens, mode lumière rouge et autonomie 30h.',
      ar: 'مصباح رأس قابل للشحن 400 لومن مع وضع الضوء الأحمر وبطارية 30 ساعة.'
    },
    specs: { lumens: '400', battery: 'USB-C Rechargeable' },
    featured: true,
    new: true
  },
  {
    id: 'p7',
    name: { en: 'Merino Base Layer Top', fr: 'Haut Base Layer Mérinos', ar: 'قميص طبقة أساسية ميرينو' },
    price: 68.00,
    originalPrice: null,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80'],
    description: {
      en: 'Lightweight merino wool base layer for temperature regulation on long hikes.',
      fr: 'Base layer en laine mérinos légère pour la régulation thermique sur les longues randonnées.',
      ar: 'طبقة أساسية من صوف الميرينو الخفيف لتنظيم درجة الحرارة في الرحلات الطويلة.'
    },
    specs: { material: '100% Merino Wool', weight: '180 g/m²' },
    featured: false,
    new: false
  },
  {
    id: 'p8',
    name: { en: 'Compact Camping Stove', fr: 'Réchaud de Camping Compact', ar: 'موقد تخييم مدمج' },
    price: 54.00,
    originalPrice: 65.00,
    category: 'camping',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600&q=80'],
    description: {
      en: 'Lightweight canister stove with piezo ignition. Perfect for mountain and desert camps.',
      fr: 'Réchaud à cartouche léger avec allumage piézo. Parfait pour les camps de montagne et de désert.',
      ar: 'موقد علبة خفيف مع إشعال بيزو. مثالي لمخيمات الجبال والصحراء.'
    },
    specs: { weight: '95 g', power: '3000 W' },
    featured: false,
    new: true
  }
];

function getProductName(product) {
  return product.name[currentLang] || product.name.en;
}

function getProductDesc(product) {
  return product.description[currentLang] || product.description.en;
}

function formatPrice(price) {
  return new Intl.NumberFormat(currentLang === 'ar' ? 'ar-MA' : currentLang === 'fr' ? 'fr-MA' : 'en-US', {
    style: 'currency',
    currency: 'MAD',
    minimumFractionDigits: 0
  }).format(price);
}
