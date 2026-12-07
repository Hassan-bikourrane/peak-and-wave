/* Peak & Wave - Outdoor Gear Product Catalog (demo products with plausible specs) */
const products = [
  {
    id: 'p1',
    name: { en: 'Atlas Trail Backpack 45L', fr: 'Sac à dos Atlas Trail 45L', ar: 'حقيبة ظهر أطلس تريل 45 لتر' },
    price: 129.00, originalPrice: 159.00, category: 'hiking',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
      'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=800&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&q=80'
    ],
    description: {
      en: 'A durable multi-day trekking pack built for Atlas and Rif trails. Ventilated back panel, adjustable harness and multiple external attachment points for poles and sleeping mat.',
      fr: 'Sac de trek multi-jours conçu pour l\'Atlas et le Rif. Dos ventilé, harnais réglable et points d\'attache pour bâtons et matelas.',
      ar: 'حقيبة تريكنج متعددة الأيام لمسارات الأطلس والريف. ظهر مهوى وأحزمة قابلة للتعديل ونقاط تثبيت خارجية.'
    },
    features: {
      en: ['45 L main capacity', 'Ventilated mesh back panel', 'Rain cover included', 'Hydration sleeve', 'Trekking-pole loops'],
      fr: ['Capacité 45 L', 'Dos mesh ventilé', 'Housse de pluie incluse', 'Poche hydratation', 'Boucles pour bâtons'],
      ar: ['سعة 45 لتر', 'ظهر شبكي مهوى', 'غطاء مطر مرفق', 'جيب ترطيب', 'حلقات عصي المشي']
    },
    specs: { weight: '1.4 kg', capacity: '45 L', material: 'Ripstop nylon', dimensions: '65 × 32 × 24 cm' },
    colors: ['Forest', 'Slate', 'Sand'],
    sizes: null,
    use: { en: 'Multi-day hiking, Atlas treks, hut-to-hut routes', fr: 'Randonnées multi-jours, treks Atlas', ar: 'تنزه متعدد الأيام، رحلات الأطلس' },
    care: { en: 'Hand wash or gentle cycle; air dry. Re-proof rain cover as needed.', fr: 'Lavage main ou cycle délicat ; séchage à l\'air.', ar: 'غسيل يدوي أو دورة لطيفة؛ تجفيف هوائي.' },
    forDestinations: ['atlas', 'rif', 'ourika'],
    featured: true, new: false, bestseller: true
  },
  {
    id: 'p2',
    name: { en: 'Sahara Lightweight Tent 2P', fr: 'Tente Sahara Légère 2P', ar: 'خيمة صحراء خفيفة لشخصين' },
    price: 189.00, originalPrice: null, category: 'camping',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80',
      'https://images.unsplash.com/photo-1478131143081-80f7f84ac502?w=800&q=80'
    ],
    description: {
      en: 'Two-person freestanding tent with strong ventilation and UV-oriented fly design, suited to desert camps and mild mountain nights.',
      fr: 'Tente 2 personnes autoportante avec bonne ventilation et double toit orienté UV, adaptée aux camps désertiques.',
      ar: 'خيمة لشخصين قائمة بذاتها بتهوية جيدة وتصميم مناسب للأشعة فوق البنفسجية لمخيمات الصحراء.'
    },
    features: {
      en: ['2-person capacity', 'Freestanding poles', 'Dual doors', 'Vestibule storage', 'Packed size ~40 cm'],
      fr: ['2 personnes', 'Arceaux autoportants', 'Deux portes', 'Abri vestibule', 'Taille pliée ~40 cm'],
      ar: ['لسخصين', 'أعمدة قائمة', 'بابان', 'دهليز تخزين', 'حجم مطوي ~40 سم']
    },
    specs: { weight: '2.1 kg', capacity: '2 persons', material: 'Siliconized nylon', packed: '40 × 15 cm' },
    colors: ['Sand', 'Olive'],
    sizes: null,
    use: { en: 'Desert camping, festival camps, mild-climate backpacking', fr: 'Camping désert, camps, backpacking climat doux', ar: 'تخييم صحراوي، مخيمات، ترحال مناخ معتدل' },
    care: { en: 'Dry fully before packing. Clean with mild soap; store unpacked when possible.', fr: 'Sécher complètement avant rangement. Savon doux.', ar: 'جفف تماماً قبل التعبئة. صابون خفيف.' },
    forDestinations: ['sahara'],
    featured: true, new: true, bestseller: true
  },
  {
    id: 'p3',
    name: { en: 'Wave Softshell Jacket', fr: 'Veste Softshell Wave', ar: 'سترة سوفت شيل ويف' },
    price: 98.00, originalPrice: 120.00, category: 'clothing',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'
    ],
    description: {
      en: 'Wind-resistant softshell for coastal paths and mountain approaches. Breathable enough for active days, with a DWR finish for light rain.',
      fr: 'Softshell coupe-vent pour sentiers côtiers et approches montagne. Respirant, finition DWR pour pluie légère.',
      ar: 'سوفت شيل مقاوم للرياح للمسارات الساحلية والجبلية. قابل للتنفس مع تشطيب مقاوم للماء الخفيف.'
    },
    features: {
      en: ['Wind-resistant face fabric', 'DWR water repellency', 'Articulated elbows', 'Two zip hand pockets', 'Adjustable hem'],
      fr: ['Tissu coupe-vent', 'Déperlant DWR', 'Coudes articulés', 'Deux poches zippées', 'Ourlet réglable'],
      ar: ['قماش مقاوم للرياح', 'مقاوم للماء DWR', 'مرفقان مفصليان', 'جيبان بسحاب', 'حافة قابلة للتعديل']
    },
    specs: { weight: '480 g', material: 'Polyester softshell', sizes: 'S–XXL' },
    colors: ['Ocean', 'Charcoal', 'Clay'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    use: { en: 'Coastal walks, approach hikes, windy viewpoints', fr: 'Promenades côtières, approches, belvédères venteux', ar: 'نزهات ساحلية، اقترابات جبلية، نقاط مراقبة' },
    care: { en: 'Machine wash cold, gentle; line dry. Reactivate DWR with low heat if needed.', fr: 'Lavage machine froid délicat ; séchage ligne.', ar: 'غسيل بارد لطيف؛ تجفيف على الحبل.' },
    forDestinations: ['taghazout', 'atlas', 'rif'],
    featured: true, new: false, bestseller: false
  },
  {
    id: 'p4',
    name: { en: 'Peak Stainless Bottle 750ml', fr: 'Bouteille Peak Inox 750ml', ar: 'زجاجة بيك ستانلس 750 مل' },
    price: 32.00, originalPrice: null, category: 'accessories',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80'],
    description: {
      en: 'Double-wall insulated bottle for hot and cold drinks on the trail. Wide mouth for ice and easy cleaning.',
      fr: 'Bouteille isotherme double paroi pour boissons chaudes et froides. Grande ouverture pour glace et nettoyage.',
      ar: 'زجاجة معزولة بجدار مزدوج للمشروبات الساخنة والباردة. فوهة واسعة للثلج والتنظيف.'
    },
    features: {
      en: ['750 ml capacity', 'Keeps cold ~24 h / hot ~12 h (typical use)', '18/8 stainless steel', 'Leak-resistant lid', 'Fits most pack side pockets'],
      fr: ['750 ml', 'Froid ~24 h / chaud ~12 h', 'Acier 18/8', 'Bouchon anti-fuite', 'Poches latérales de sac'],
      ar: ['750 مل', 'بارد ~24 س / حار ~12 س', 'ستانلس 18/8', 'غطاء مانع للتسرب', 'يناسب جيوب الحقيبة']
    },
    specs: { capacity: '750 ml', material: '18/8 stainless steel', weight: '350 g' },
    colors: ['Steel', 'Matte Black', 'Ocean'],
    sizes: null,
    use: { en: 'Day hikes, desert days, city-to-trail', fr: 'Randonnées journée, désert, ville-sentier', ar: 'تنزه يومي، أيام صحراوية، مدينة-مسار' },
    care: { en: 'Hand wash recommended. Do not freeze when full.', fr: 'Lavage main recommandé. Ne pas congeler pleine.', ar: 'غسيل يدوي مفضل. لا تجمد وهي ممتلئة.' },
    forDestinations: ['atlas', 'sahara', 'ourika', 'akchour'],
    featured: false, new: true, bestseller: true
  },
  {
    id: 'p5',
    name: { en: 'Ocean Dry Bag 20L', fr: 'Sac Étanche Ocean 20L', ar: 'حقيبة جافة محيط 20 لتر' },
    price: 45.00, originalPrice: 55.00, category: 'water',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80'],
    description: {
      en: 'Roll-top waterproof dry bag for surfing, kayaking and beach days. Protects clothes and electronics from spray and dunks.',
      fr: 'Sac étanche à enroulement pour surf, kayak et plage. Protège vêtements et électronique des éclaboussures.',
      ar: 'حقيبة جافة بلفة علوية للركوب على الأمواج والكاياك والشاطئ. تحمي الملابس والإلكترونيات.'
    },
    features: {
      en: ['20 L capacity', 'Roll-top closure', 'Reinforced base', 'Shoulder strap', 'Bright colour options for visibility'],
      fr: ['20 L', 'Fermeture à enroulement', 'Fond renforcé', 'Bandoulière', 'Couleurs visibles'],
      ar: ['20 لتر', 'إغلاق بلفة', 'قاعدة معززة', 'حزام كتف', 'ألوان واضحة']
    },
    specs: { capacity: '20 L', material: 'PVC tarpaulin', weight: '320 g' },
    colors: ['Ocean Blue', 'Orange', 'Black'],
    sizes: null,
    use: { en: 'Surf sessions, boat trips, rainy trail approaches', fr: 'Sessions surf, sorties bateau, approches pluvieuses', ar: 'جلسات ركوب أمواج، رحلات قارب، اقترابات ممطرة' },
    care: { en: 'Rinse salt water after use. Air dry fully before storing.', fr: 'Rincer l\'eau salée. Sécher complètement.', ar: 'اشطف ماء البحر. جفف تماماً قبل التخزين.' },
    forDestinations: ['taghazout'],
    featured: false, new: false, bestseller: false
  },
  {
    id: 'p6',
    name: { en: 'Trail Headlamp 400lm', fr: 'Lampe Frontale Trail 400lm', ar: 'مصباح رأس تريل 400 لومن' },
    price: 39.00, originalPrice: null, category: 'safety',
    image: 'https://images.unsplash.com/photo-1535603915896-95c4a8a8d9f8?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1535603915896-95c4a8a8d9f8?w=800&q=80'],
    description: {
      en: 'Compact rechargeable headlamp for pre-dawn starts and night camps. Spot and flood modes plus red light to preserve night vision.',
      fr: 'Lampe frontale rechargeable compacte pour départs avant l\'aube et camps. Modes spot/flood et lumière rouge.',
      ar: 'مصباح رأس مدمج قابل للشحن لبدايات ما قبل الفجر والمخيمات. أوضاع بقعة/فيضان وضوء أحمر.'
    },
    features: {
      en: ['Up to 400 lumens', 'Red night mode', 'USB-C rechargeable', 'IPX4 weather resistance', 'Tilting head'],
      fr: ['Jusqu\'à 400 lumens', 'Mode rouge', 'Recharge USB-C', 'Résistance IPX4', 'Tête inclinable'],
      ar: ['حتى 400 لومن', 'وضع أحمر', 'شحن USB-C', 'مقاومة IPX4', 'رأس قابل للإمالة']
    },
    specs: { lumens: '400', battery: 'USB-C rechargeable', weight: '95 g' },
    colors: ['Black'],
    sizes: null,
    use: { en: 'Alpine starts, night hiking, camp chores', fr: 'Départs matinaux, randonnée de nuit, camp', ar: 'بدايات فجرية، تنزه ليلي، مهام المخيم' },
    care: { en: 'Charge before long trips. Store with partial charge if unused for months.', fr: 'Charger avant les longs voyages.', ar: 'اشحن قبل الرحلات الطويلة.' },
    forDestinations: ['atlas', 'sahara', 'rif'],
    featured: true, new: true, bestseller: false
  },
  {
    id: 'p7',
    name: { en: 'Rif Merino Base Layer', fr: 'Sous-couche Mérinos Rif', ar: 'طبقة أساسية ميرينو ريف' },
    price: 68.00, originalPrice: null, category: 'clothing',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80'],
    description: {
      en: 'Lightweight merino long-sleeve for temperature regulation on cool mornings and layered mountain days.',
      fr: 'Manche longue mérinos légère pour réguler la température les matins frais et les journées en altitude.',
      ar: 'كم طويل ميرينو خفيف لتنظيم الحرارة في الصباحات الباردة وأيام الجبال.'
    },
    features: {
      en: ['Merino wool blend', 'Odour resistant', 'Next-to-skin comfort', 'Thumb loops', 'Flatlock seams'],
      fr: ['Mélange laine mérinos', 'Anti-odeur', 'Confort peau', 'Passes-pouces', 'Coutures plates'],
      ar: ['مزيج صوف ميرينو', 'مقاوم للروائح', 'راحة على الجلد', 'حلقات إبهام', 'درزات مسطحة']
    },
    specs: { weight: '180 g', material: 'Merino blend', sizes: 'S–XL' },
    colors: ['Charcoal', 'Forest'],
    sizes: ['S', 'M', 'L', 'XL'],
    use: { en: 'Cool-season hiking, desert nights, travel layering', fr: 'Randonnée saison fraîche, nuits désert, voyage', ar: 'تنزه موسم بارد، ليالي صحراوية، طبقات سفر' },
    care: { en: 'Wool cycle or hand wash cold. Lay flat to dry.', fr: 'Cycle laine ou lavage main froid. Sécher à plat.', ar: 'دورة صوف أو غسيل يدوي بارد. جفف مسطحاً.' },
    forDestinations: ['atlas', 'sahara', 'rif'],
    featured: false, new: true, bestseller: false
  },
  {
    id: 'p8',
    name: { en: 'Cascade Trekking Poles (Pair)', fr: 'Bâtons de Randonnée Cascade (Paire)', ar: 'عصي تنزه كاسكيد (زوج)' },
    price: 54.00, originalPrice: 69.00, category: 'hiking',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80'],
    description: {
      en: 'Collapsible aluminium trekking poles with cork grips for rocky Atlas paths and long descents.',
      fr: 'Bâtons télescopiques aluminium avec poignées liège pour sentiers rocheux de l\'Atlas.',
      ar: 'عصي تنزه ألمنيوم قابلة للطي بمقابض فلين لمسارات الأطلس الصخرية.'
    },
    features: {
      en: ['Aluminium shafts', 'Cork grips', 'Quick-lock adjustment', 'Carbide tips', 'Collapses for pack storage'],
      fr: ['Tubes aluminium', 'Poignées liège', 'Réglage quick-lock', 'Pointes carbure', 'Pliables'],
      ar: ['أعمدة ألمنيوم', 'مقابض فلين', 'ضبط سريع', 'رؤوس كربيد', 'قابلة للطي']
    },
    specs: { weight: '480 g / pair', material: 'Aluminium', length: '65–135 cm' },
    colors: ['Black / Cork'],
    sizes: null,
    use: { en: 'Steep descents, loaded treks, knee-friendly pacing', fr: 'Descente raide, treks chargés, genoux', ar: 'انحدارات حادة، رحلات محملة، ركبتان' },
    care: { en: 'Rinse mud; dry locks. Check tips before long trips.', fr: 'Rincer la boue ; sécher les verrous.', ar: 'اشطف الطين؛ جفف الأقفال.' },
    forDestinations: ['atlas', 'akchour', 'ourika', 'rif'],
    featured: false, new: false, bestseller: true
  },
  {
    id: 'p9',
    name: { en: 'Desert Sleeping Bag 5°C', fr: 'Sac de Couchage Désert 5°C', ar: 'كيس نوم صحراء 5°م' },
    price: 112.00, originalPrice: null, category: 'camping',
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80'],
    description: {
      en: 'Synthetic mummy bag rated for cool desert nights and shoulder-season camps. Compresses into a compact stuff sack.',
      fr: 'Sac momie synthétique pour nuits fraîches du désert et mi-saison. Se compresse dans un sac de rangement.',
      ar: 'كيس مومياء صناعي للليالي الباردة في الصحراء ومواسم الانتقال. ينضغط في كيس تعبئة.'
    },
    features: {
      en: ['Comfort around 5°C (demo rating)', 'Synthetic fill', 'Draft collar', 'Internal pocket', 'Compression sack included'],
      fr: ['Confort vers 5 °C (indicatif)', 'Garnissage synthétique', 'Col anti-froid', 'Poche interne', 'Sac de compression'],
      ar: ['راحة حوالي 5°م (تقديري)', 'حشو صناعي', 'ياقة مانعة للتيارات', 'جيب داخلي', 'كيس ضغط']
    },
    specs: { weight: '1.3 kg', material: 'Synthetic fill', packed: '28 × 18 cm' },
    colors: ['Navy', 'Olive'],
    sizes: ['Regular', 'Long'],
    use: { en: 'Desert camps, mountain huts, cool nights', fr: 'Camps désert, refuges, nuits fraîches', ar: 'مخيمات صحراوية، ملاجئ، ليالٍ باردة' },
    care: { en: 'Wash per label; dry thoroughly. Store uncompressed when possible.', fr: 'Laver selon étiquette ; sécher complètement.', ar: 'اغسل حسب البطاقة؛ جفف تماماً.' },
    forDestinations: ['sahara', 'atlas'],
    featured: true, new: false, bestseller: false
  },
  {
    id: 'p10',
    name: { en: 'Coastal Cap SPF', fr: 'Casquette Côtière SPF', ar: 'قبعة ساحلية SPF' },
    price: 28.00, originalPrice: null, category: 'accessories',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80'],
    description: {
      en: 'Quick-dry cap with a broad brim for Atlantic glare and high-sun valley days.',
      fr: 'Casquette séchage rapide à large bord pour l\'éclat atlantique et les vallées ensoleillées.',
      ar: 'قبعة سريعة الجفاف بحافة عريضة لوهج الأطلسي وأيام الوديان المشمسة.'
    },
    features: {
      en: ['UPF-oriented fabric (demo)', 'Adjustable strap', 'Sweatband', 'Packable brim'],
      fr: ['Tissu orienté UPF (démo)', 'Sangle réglable', 'Bandeau anti-transpiration', 'Bord pliable'],
      ar: ['قماش موجه UPF (تجريبي)', 'حزام قابل للتعديل', 'شريط عرق', 'حافة قابلة للطي']
    },
    specs: { weight: '75 g', material: 'Polyester' },
    colors: ['Sand', 'Ocean', 'White'],
    sizes: ['One size'],
    use: { en: 'Beach, boat, exposed ridges', fr: 'Plage, bateau, crêtes exposées', ar: 'شاطئ، قارب، قمم مكشوفة' },
    care: { en: 'Hand or machine wash cold.', fr: 'Lavage main ou machine froid.', ar: 'غسيل يدوي أو آلة بارد.' },
    forDestinations: ['taghazout', 'ourika', 'sahara'],
    featured: false, new: true, bestseller: false
  }
];

const categories = [
  { id: 'hiking', name: { en: 'Hiking & Trekking', fr: 'Randonnée & Trek', ar: 'تنزه وتريكنج' }, image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80' },
  { id: 'camping', name: { en: 'Camping', fr: 'Camping', ar: 'تخييم' }, image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80' },
  { id: 'clothing', name: { en: 'Outdoor Clothing', fr: 'Vêtements outdoor', ar: 'ملابس خارجية' }, image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80' },
  { id: 'accessories', name: { en: 'Accessories', fr: 'Accessoires', ar: 'إكسسوارات' }, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80' },
  { id: 'water', name: { en: 'Water Sports', fr: 'Sports nautiques', ar: 'رياضات مائية' }, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80' },
  { id: 'safety', name: { en: 'Safety & Lights', fr: 'Sécurité & Éclairage', ar: 'سلامة وإضاءة' }, image: 'https://images.unsplash.com/photo-1535603915896-95c4a8a8d9f8?w=800&q=80' }
];

function getProductName(p) { const lang = (typeof currentLang !== 'undefined' ? currentLang : 'en'); return (p.name && (p.name[lang] || p.name.en)) || ''; }
function getProductDesc(p) { return p.description[currentLang] || p.description.en; }
function getProductFeatures(p) { return (p.features && (p.features[currentLang] || p.features.en)) || []; }
function getCatName(c) { return c.name[currentLang] || c.name.en; }
function productsForDestination(destId) {
  return products.filter(p => p.forDestinations && p.forDestinations.includes(destId));
}
function formatPrice(n) {
  const lang = (typeof currentLang !== 'undefined' ? currentLang : 'en');
  try {
    return new Intl.NumberFormat(lang === 'fr' ? 'fr-MA' : lang === 'ar' ? 'ar-MA' : 'en-US', {
      style: 'currency', currency: 'MAD', maximumFractionDigits: 0
    }).format(n);
  } catch (e) {
    return n + ' MAD';
  }
}
