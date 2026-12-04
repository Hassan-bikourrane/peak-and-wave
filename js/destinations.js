/* Peak & Wave - Destinations & Adventures Data */
const destinations = [
  {
    id: 'atlas',
    name: { en: 'Atlas Mountains', fr: 'Montagnes de l\'Atlas', ar: 'جبال الأطلس' },
    short: {
      en: 'Towering peaks, Berber villages and dramatic trails.',
      fr: 'Sommets majestueux, villages berbères et sentiers spectaculaires.',
      ar: 'قمم شاهقة وقرى أمازيغية ومسارات درامية.'
    },
    description: {
      en: 'Home to Mount Toubkal, the highest peak in North Africa. Experience snowy summits, rocky terrain, hiking and authentic Berber hospitality.',
      fr: 'Foyer du Mont Toubkal, le plus haut sommet d\'Afrique du Nord. Sommets enneigés, terrain rocheux, randonnée et hospitalité berbère authentique.',
      ar: 'موطن جبل توبقال، أعلى قمة في شمال أفريقيا. قمم مغطاة بالثلوج وتضاريس صخرية وتنزه وضيافة أمازيغية أصيلة.'
    },
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1454496522488-7a6e232fd0bf?w=800&q=80'
    ],
    category: ['mountains', 'hiking'],
    difficulty: 'challenging',
    season: 'spring',
    duration: '3-7 days',
    priceFrom: 890,
    activities: ['Hiking', 'Trekking', 'Village stays', 'Photography']
  },
  {
    id: 'sahara',
    name: { en: 'Sahara Desert', fr: 'Désert du Sahara', ar: 'صحراء الصحراء' },
    short: {
      en: 'Endless dunes, starlit nights and camel caravans.',
      fr: 'Dunes infinies, nuits étoilées et caravanes de chameaux.',
      ar: 'كثبان لا تنتهي وليالٍ مرصعة بالنجوم وقوافل الجمال.'
    },
    description: {
      en: 'Experience the magic of Erg Chebbi and Erg Chigaga. Camel trekking, desert camps under the stars, and the profound silence of the Sahara.',
      fr: 'Vivez la magie d\'Erg Chebbi et Erg Chigaga. Randonnée à dos de chameau, camps désertiques sous les étoiles et le silence profond du Sahara.',
      ar: 'عش سحر إرغ شيبي وإرغ شيقاغا. رحلات الجمال ومخيمات الصحراء تحت النجوم وصمت الصحراء العميق.'
    },
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80',
      'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=800&q=80'
    ],
    category: ['desert'],
    difficulty: 'moderate',
    season: 'autumn',
    duration: '2-4 days',
    priceFrom: 750,
    activities: ['Camel trekking', 'Desert camping', 'Stargazing', '4x4']
  },
  {
    id: 'akchour',
    name: { en: 'Akchour & Waterfalls', fr: 'Akchour & Cascades', ar: 'أكدشور والشلالات' },
    short: {
      en: 'Lush mountains, natural pools and God\'s Bridge.',
      fr: 'Montagnes verdoyantes, piscines naturelles et Pont de Dieu.',
      ar: 'جبال خضراء وبرك طبيعية وجسر الله.'
    },
    description: {
      en: 'Discover the green paradise of the Rif with waterfalls, natural swimming pools and the impressive God\'s Bridge rock formation.',
      fr: 'Découvrez le paradis vert du Rif avec ses cascades, piscines naturelles et l\'impressionnant Pont de Dieu.',
      ar: 'اكتشف الجنة الخضراء في الريف مع الشلالات والبرك الطبيعية وتكوين صخرة جسر الله المذهل.'
    },
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80',
      'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80'
    ],
    category: ['waterfall', 'hiking', 'mountains'],
    difficulty: 'easy',
    season: 'spring',
    duration: '1-2 days',
    priceFrom: 320,
    activities: ['Hiking', 'Swimming', 'Nature walks', 'Photography']
  },
  {
    id: 'taghazout',
    name: { en: 'Taghazout Coast', fr: 'Côte de Taghazout', ar: 'ساحل تغازوت' },
    short: {
      en: 'Atlantic waves, surf culture and golden beaches.',
      fr: 'Vagues de l\'Atlantique, culture surf et plages dorées.',
      ar: 'أمواج الأطلسي وثقافة ركوب الأمواج وشواطئ ذهبية.'
    },
    description: {
      en: 'Morocco\'s premier surf destination. Relaxed vibe, consistent waves, yoga, and beautiful coastal scenery.',
      fr: 'La première destination de surf du Maroc. Ambiance détendue, vagues constantes, yoga et magnifiques paysages côtiers.',
      ar: 'وجهة ركوب الأمواج الأولى في المغرب. أجواء مريحة وأمواج ثابتة ويوغا ومناظر ساحلية جميلة.'
    },
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80',
      'https://images.unsplash.com/photo-1455729552865-365f484e9b9c?w=800&q=80'
    ],
    category: ['beach'],
    difficulty: 'easy',
    season: 'year_round',
    duration: '3-7 days',
    priceFrom: 580,
    activities: ['Surfing', 'Yoga', 'Beach walks', 'Sunset sessions']
  },
  {
    id: 'ourika',
    name: { en: 'Ourika Valley', fr: 'Vallée de l\'Ourika', ar: 'وادي أوريكا' },
    short: {
      en: 'Green valleys, waterfalls and mountain villages near Marrakech.',
      fr: 'Vallées vertes, cascades et villages de montagne près de Marrakech.',
      ar: 'وديان خضراء وشلالات وقرى جبلية قرب مراكش.'
    },
    description: {
      en: 'A beautiful day-trip destination from Marrakech featuring river walks, waterfalls and traditional Berber life.',
      fr: 'Destination idéale pour une excursion d\'une journée depuis Marrakech : promenades au bord de la rivière, cascades et vie berbère traditionnelle.',
      ar: 'وجهة مثالية لرحلة يومية من مراكش مع نزهات على ضفاف النهر والشلالات والحياة الأمازيغية التقليدية.'
    },
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80'
    ],
    category: ['mountains', 'waterfall', 'hiking'],
    difficulty: 'easy',
    season: 'spring',
    duration: '1 day',
    priceFrom: 280,
    activities: ['Day hikes', 'Waterfalls', 'Local markets']
  },
  {
    id: 'rif',
    name: { en: 'Rif Mountains', fr: 'Montagnes du Rif', ar: 'جبال الريف' },
    short: {
      en: 'Green peaks, Mediterranean views and hidden trails.',
      fr: 'Sommets verts, vues méditerranéennes et sentiers secrets.',
      ar: 'قمم خضراء وإطلالات متوسطية ومسارات مخفية.'
    },
    description: {
      en: 'Lush and less-visited mountains offering stunning Mediterranean vistas, traditional villages and excellent hiking.',
      fr: 'Montagnes verdoyantes et moins fréquentées offrant de superbes vues sur la Méditerranée, villages traditionnels et excellentes randonnées.',
      ar: 'جبال خضراء أقل زيارة توفر إطلالات مذهلة على البحر المتوسط وقرى تقليدية وتنزه ممتاز.'
    },
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80'
    ],
    category: ['mountains', 'hiking'],
    difficulty: 'moderate',
    season: 'spring',
    duration: '2-5 days',
    priceFrom: 650,
    activities: ['Hiking', 'Village stays', 'Nature photography']
  }
];

const adventures = [
  {
    id: 'a1',
    title: { en: 'Toubkal Summit Challenge', fr: 'Défi Sommet Toubkal', ar: 'تحدي قمة توبقال' },
    destination: 'atlas',
    duration: 4,
    price: 1250,
    difficulty: 'challenging',
    groupSize: '4-12',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    included: ['Guide', 'Accommodation', 'Meals', 'Permits'],
    excluded: ['Flights', 'Personal gear', 'Insurance']
  },
  {
    id: 'a2',
    title: { en: 'Sahara Stars Expedition', fr: 'Expédition Étoiles du Sahara', ar: 'بعثة نجوم الصحراء' },
    destination: 'sahara',
    duration: 3,
    price: 980,
    difficulty: 'moderate',
    groupSize: '6-16',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80',
    included: ['Camel trek', 'Desert camp', 'Meals', 'Transport'],
    excluded: ['Flights', 'Alcohol', 'Tips']
  },
  {
    id: 'a3',
    title: { en: 'Surf & Yoga Week', fr: 'Semaine Surf & Yoga', ar: 'أسبوع ركوب الأمواج واليوغا' },
    destination: 'taghazout',
    duration: 7,
    price: 1450,
    difficulty: 'easy',
    groupSize: '8-14',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80',
    included: ['Surf lessons', 'Yoga sessions', 'Accommodation', 'Breakfast'],
    excluded: ['Lunch & Dinner', 'Flights']
  },
  {
    id: 'a4',
    title: { en: 'Akchour Waterfalls Day Trip', fr: 'Excursion Cascades d\'Akchour', ar: 'رحلة يومية لشلالات أكدشور' },
    destination: 'akchour',
    duration: 1,
    price: 320,
    difficulty: 'easy',
    groupSize: '4-20',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80',
    included: ['Transport', 'Guide', 'Lunch'],
    excluded: ['Personal expenses']
  }
];

function getDestName(d) {
  return d.name[currentLang] || d.name.en;
}

function getDestShort(d) {
  return d.short[currentLang] || d.short.en;
}

function getDestDesc(d) {
  return d.description[currentLang] || d.description.en;
}

function getAdvTitle(a) {
  return a.title[currentLang] || a.title.en;
}
