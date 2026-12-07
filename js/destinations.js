/* Peak & Wave - Expanded Destinations & Adventures Data */
const destinations = [
  {
    id: 'atlas',
    name: { en: 'Atlas Mountains', fr: 'Montagnes de l\'Atlas', ar: 'جبال الأطلس' },
    region: { en: 'High Atlas · Morocco', fr: 'Haut Atlas · Maroc', ar: 'الأطلس الكبير · المغرب' },
    short: {
      en: 'Towering peaks, Berber villages and dramatic trails around North Africa\'s highest summit.',
      fr: 'Sommets majestueux, villages berbères et sentiers spectaculaires autour du plus haut sommet d\'Afrique du Nord.',
      ar: 'قمم شاهقة وقرى أمازيغية ومسارات درامية حول أعلى قمة في شمال أفريقيا.'
    },
    description: {
      en: 'The High Atlas is home to Mount Toubkal (4,167 m), the highest peak in North Africa. From the trailhead village of Imlil (about 1,740 m), routes climb through juniper and walnut valleys, past Berber hamlets, to high mountain refuges and the rocky summit ridge. Expect dramatic elevation change, clear mountain light, and genuine village hospitality.',
      fr: 'Le Haut Atlas abrite le mont Toubkal (4 167 m), le plus haut sommet d\'Afrique du Nord. Depuis le village d\'Imlil (environ 1 740 m), les itinéraires montent à travers des vallées de genévriers et de noyers, passent par des hameaux berbères, jusqu\'aux refuges d\'altitude et à l\'arête rocheuse du sommet.',
      ar: 'يضم الأطلس الكبير جبل توبقال (4167 م)، أعلى قمة في شمال أفريقيا. من قرية إيمليل (حوالي 1740 م) تصعد المسارات عبر وديان العرعر والجوز وتمر بقرى أمازيغية وصولاً إلى ملاجئ الجبال العالية وقمة الصخور.'
    },
    intro: {
      en: 'Imlil sits roughly 65 km from Marrakech (about 1.5 hours by road). Day walks reach Armed, Tamatert and the shrine of Sidi Chamharouch; multi-day circuits cross high passes; the classic Toubkal ascent typically takes two to four days with a local guide.',
      fr: 'Imlil se trouve à environ 65 km de Marrakech (environ 1 h 30 de route). Les marches d\'une journée mènent à Armed, Tamatert et au sanctuaire de Sidi Chamharouch ; les circuits de plusieurs jours franchissent des cols élevés.',
      ar: 'تقع إيمليل على بعد حوالي 65 كم من مراكش (حوالي ساعة ونصف بالسيارة). تنزهات يومية تصل إلى أرمد وتماترت ومزار سيدي شمحروش؛ والدارات متعددة الأيام تعبر ممرات عالية.'
    },
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1454496522488-7a6e232fd0bf?w=1200&q=80',
      'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=70'
    ],
    category: ['mountains', 'hiking'],
    difficulty: 'challenging',
    season: 'spring',
    seasonDetail: {
      en: 'Best for valley trekking: April–June and September–October. Toubkal summit without winter gear: roughly June to early October. Winter (Nov–Mar) above ~3,500 m often requires crampons, ice axe and a winter-qualified guide. Local guides are mandatory for foreigners on the Toubkal route.',
      fr: 'Meilleure période pour les randonnées de vallée : avril–juin et septembre–octobre. Sommet du Toubkal sans matériel d\'hiver : environ juin à début octobre. En hiver, un guide qualifié hiver et du matériel technique sont souvent nécessaires.',
      ar: 'أفضل وقت لتنزه الوديان: أبريل–يونيو وسبتمبر–أكتوبر. قمة توبقال بدون معدات شتوية: تقريباً يونيو إلى أوائل أكتوبر. في الشتاء غالباً ما يلزم دليل مؤهل ومعدات تقنية.'
    },
    duration: '3–7 days',
    priceFrom: 890,
    activities: [
      { name: { en: 'Toubkal summit trek', fr: 'Ascension du Toubkal', ar: 'صعود توبقال' }, difficulty: 'challenging', duration: '2–4 days', desc: { en: 'Classic ascent from Imlil via mountain refuges to 4,167 m.', fr: 'Ascension classique depuis Imlil via les refuges jusqu\'à 4 167 m.', ar: 'صعود كلاسيكي من إيمليل عبر الملاجئ إلى 4167 م.' } },
      { name: { en: 'Valley day hikes', fr: 'Randonnées de vallée', ar: 'تنزه يومي في الوديان' }, difficulty: 'easy', duration: '4–7 hrs', desc: { en: 'Walks to Armed, Tamatert or Sidi Chamharouch with village views.', fr: 'Marches vers Armed, Tamatert ou Sidi Chamharouch.', ar: 'مشي إلى أرمد أو تماترت أو سيدي شمحروش.' } },
      { name: { en: 'Berber village stays', fr: 'Séjours en villages berbères', ar: 'إقامة في قرى أمازيغية' }, difficulty: 'easy', duration: '1–3 nights', desc: { en: 'Overnight in family-run gîtes with traditional meals.', fr: 'Nuitées en gîtes familiaux avec repas traditionnels.', ar: 'مبيت في نزل عائلية مع وجبات تقليدية.' } },
      { name: { en: 'Photography trails', fr: 'Sentiers photo', ar: 'مسارات التصوير' }, difficulty: 'moderate', duration: 'Half / full day', desc: { en: 'High passes and ridgelines for dramatic light and landscapes.', fr: 'Cols et crêtes pour des paysages spectaculaires.', ar: 'ممرات وقمم للمناظر الدرامية.' } }
    ],
    attractions: [
      { name: { en: 'Mount Toubkal', fr: 'Mont Toubkal', ar: 'جبل توبقال' }, desc: { en: 'Highest peak in North Africa at 4,167 m. Non-technical in summer; serious winter mountaineering otherwise.', fr: 'Plus haut sommet d\'Afrique du Nord (4 167 m).', ar: 'أعلى قمة في شمال أفريقيا (4167 م).' } },
      { name: { en: 'Imlil', fr: 'Imlil', ar: 'إيمليل' }, desc: { en: 'Main trailhead village (~1,740 m), shops, guides and gîtes about 1.5 hours from Marrakech.', fr: 'Village de départ principal, boutiques et gîtes.', ar: 'قرية الانطلاق الرئيسية مع محلات ونزل.' } },
      { name: { en: 'Sidi Chamharouch', fr: 'Sidi Chamharouch', ar: 'سيدي شمحروش' }, desc: { en: 'Important local shrine and rest stop on the way toward the Toubkal refuges.', fr: 'Sanctuaire et halte sur le chemin des refuges.', ar: 'مزار ومحطة استراحة على الطريق نحو الملاجئ.' } }
    ],
    practical: {
      en: 'Reach Imlil by private transfer or shared taxi from Marrakech (~1.5 hrs). Book a licensed local guide for Toubkal (required for foreigners). Pack layers, sun protection, and sturdy boots; winter needs technical kit. Stay in mountain gîtes or refuges. Suggested stay: 3–5 days for a proper trek.',
      fr: 'Accès à Imlil en transfert privé ou grand taxi depuis Marrakech (~1 h 30). Guide local agréé obligatoire pour le Toubkal. Emportez des couches, protection solaire et bonnes chaussures. Séjour conseillé : 3–5 jours.',
      ar: 'الوصول إلى إيمليل بنقل خاص أو تاكسي من مراكش (~1.5 ساعة). دليل محلي مرخص إلزامي لتوبقال. أحضر طبقات ملابس وحماية من الشمس وأحذية قوية. مدة الإقامة المقترحة: 3–5 أيام.'
    },
    whatToBring: { en: 'Hiking boots, layers, waterproof shell, sun hat, sunglasses, headtorch, 20–30 L daypack, water bottles.', fr: 'Chaussures de randonnée, couches, veste imperméable, chapeau, lunettes, lampe frontale, sac à dos 20–30 L.', ar: 'أحذية تنزه، طبقات ملابس، معطف مقاوم للماء، قبعة، نظارات شمس، مصباح رأس، حقيبة 20–30 لتر.' }
  },
  {
    id: 'sahara',
    name: { en: 'Sahara Desert', fr: 'Désert du Sahara', ar: 'صحراء الصحراء' },
    region: { en: 'Erg Chebbi · Merzouga · Morocco', fr: 'Erg Chebbi · Merzouga · Maroc', ar: 'إرغ شيبي · مرزوكة · المغرب' },
    short: {
      en: 'Endless dunes of Erg Chebbi, camel caravans and starlit desert camps.',
      fr: 'Dunes infinies d\'Erg Chebbi, caravanes de chameaux et camps sous les étoiles.',
      ar: 'كثبان إرغ شيبي اللامتناهية وقوافل الجمال ومخيمات تحت النجوم.'
    },
    description: {
      en: 'Erg Chebbi near Merzouga is one of Morocco\'s most accessible true sand-sea landscapes. Dunes rise tens of metres above the plain; sunset and sunrise paint them gold and rose. Overnight camps, camel treks and the deep quiet of the desert define the experience.',
      fr: 'L\'Erg Chebbi près de Merzouga est l\'un des paysages de dunes les plus accessibles du Maroc. Les dunes s\'élèvent de plusieurs dizaines de mètres ; le lever et le coucher du soleil les peignent d\'or et de rose.',
      ar: 'إرغ شيبي قرب مرزوكة من أكثر مناظر بحر الرمال سهولة في الوصول في المغرب. ترتفع الكثبان عشرات الأمتار؛ شروق الشمس وغروبها يلونانها بالذهب والوردي.'
    },
    intro: {
      en: 'Merzouga is the main gateway. Most visitors arrive from Marrakech or Fes (long road days or domestic flights + transfer). Camel rides are usually timed for late afternoon into camp and early morning sunrise. Summer midday heat is extreme; plan activity for early and late hours.',
      fr: 'Merzouga est la porte d\'entrée principale. La plupart des visiteurs arrivent de Marrakech ou Fès. Les balades à dos de chameau se font souvent en fin d\'après-midi vers le camp et au lever du soleil.',
      ar: 'مرزوكة هي البوابة الرئيسية. يصل معظم الزوار من مراكش أو فاس. جولات الجمال غالباً في أواخر الظهيرة نحو المخيم وعند شروق الشمس.'
    },
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&q=80',
      'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=1200&q=80',
      'https://images.unsplash.com/photo-1547234935-80c3815bac76?w=1200&q=80',
      'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=1200&q=80',
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&q=70'
    ],
    category: ['desert'],
    difficulty: 'moderate',
    season: 'autumn',
    seasonDetail: {
      en: 'Best overall: late October–November and February–April — warm days, cool nights, comfortable camps. Summer (June–August) often exceeds 40°C; activities limited to early morning and late afternoon. Clear stars are excellent November–February around new moon.',
      fr: 'Meilleure période : fin octobre–novembre et février–avril. L\'été dépasse souvent 40 °C ; activités limitées au matin et en fin de journée. Ciel étoilé excellent de novembre à février.',
      ar: 'أفضل فترة: أواخر أكتوبر–نوفمبر وفبراير–أبريل. الصيف يتجاوز غالباً 40°م؛ الأنشطة محدودة بالصباح الباكر وأواخر الظهيرة. سماء مرصعة ممتازة نوفمبر–فبراير.'
    },
    duration: '2–4 days',
    priceFrom: 750,
    activities: [
      { name: { en: 'Camel trekking', fr: 'Randonnée à dos de chameau', ar: 'رحلات الجمال' }, difficulty: 'easy', duration: '1–2 hrs / multi-day', desc: { en: 'Classic sunset ride into the dunes and optional multi-day caravan routes.', fr: 'Balade classique au coucher du soleil dans les dunes.', ar: 'جولة كلاسيكية عند الغروب في الكثبان.' } },
      { name: { en: 'Desert camp nights', fr: 'Nuits en camp désertique', ar: 'ليالٍ في مخيم صحراوي' }, difficulty: 'easy', duration: '1–2 nights', desc: { en: 'Bivouac or fixed camps under exceptionally dark skies.', fr: 'Bivouacs ou camps fixes sous un ciel très sombre.', ar: 'مخيمات تحت سماء مظلمة استثنائياً.' } },
      { name: { en: 'Stargazing', fr: 'Observation des étoiles', ar: 'مراقبة النجوم' }, difficulty: 'easy', duration: 'Evening', desc: { en: 'Minimal light pollution makes the Milky Way highly visible on clear nights.', fr: 'Pollution lumineuse minimale ; Voie lactée très visible.', ar: 'تلوث ضوئي ضئيل؛ درب التبانة واضح جداً.' } },
      { name: { en: '4x4 dune exploration', fr: 'Exploration en 4x4', ar: 'استكشاف بسيارات الدفع الرباعي' }, difficulty: 'easy', duration: 'Half day', desc: { en: 'Access remote dune fields and viewpoints beyond camel range.', fr: 'Accès à des zones de dunes plus éloignées.', ar: 'الوصول إلى مناطق كثبان أبعد.' } }
    ],
    attractions: [
      { name: { en: 'Erg Chebbi', fr: 'Erg Chebbi', ar: 'إرغ شيبي' }, desc: { en: 'Vast dune field near Merzouga; dunes can rise nearly 150 m above the surrounding plain.', fr: 'Immense erg près de Merzouga ; dunes pouvant atteindre près de 150 m.', ar: 'حقل كثبان شاسع قرب مرزوكة؛ قد ترتفع الكثبان نحو 150 م.' } },
      { name: { en: 'Merzouga', fr: 'Merzouga', ar: 'مرزوكة' }, desc: { en: 'Gateway village with hotels, camps and tour operators.', fr: 'Village porte d\'entrée avec hôtels, camps et opérateurs.', ar: 'قرية البوابة مع فنادق ومخيمات ومنظمين.' } },
      { name: { en: 'Khamlia', fr: 'Khamlia', ar: 'خاملية' }, desc: { en: 'Nearby village known for Gnawa music traditions.', fr: 'Village voisin connu pour la musique gnawa.', ar: 'قرية مجاورة معروفة بتقاليد موسيقى الكناوة.' } }
    ],
    practical: {
      en: 'Long road transfer from Marrakech or Fes, or fly to a regional airport and transfer. Book camps in advance in peak season. Bring layers (big day–night temperature swing), scarf/hat, strong sunscreen. Suggested stay: 2–3 days including one full night in the dunes.',
      fr: 'Long trajet depuis Marrakech ou Fès, ou vol régional + transfert. Réservez les camps à l\'avance. Emportez des couches (fort écart jour/nuit), foulard, crème solaire. Séjour conseillé : 2–3 jours.',
      ar: 'نقل بري طويل من مراكش أو فاس، أو رحلة جوية إقليمية + نقل. احجز المخيمات مسبقاً. أحضر طبقات ملابس (فرق كبير بين النهار والليل) ووشاحاً وواقي شمس. مدة مقترحة: 2–3 أيام.'
    },
    whatToBring: { en: 'Light layers + warm jacket for night, scarf or cheche, sunglasses, sunscreen, closed shoes for sand, headtorch.', fr: 'Couches légères + veste chaude pour la nuit, foulard, lunettes, crème solaire, chaussures fermées, lampe frontale.', ar: 'طبقات خفيفة + سترة دافئة لليل، وشاح، نظارات، واقي شمس، أحذية مغلقة، مصباح رأس.' }
  },
  {
    id: 'akchour',
    name: { en: 'Akchour & Waterfalls', fr: 'Akchour & Cascades', ar: 'أكدشور والشلالات' },
    region: { en: 'Talassemtane National Park · Rif · Morocco', fr: 'Parc national de Talassemtane · Rif · Maroc', ar: 'منتزه تلاسمطان الوطني · الريف · المغرب' },
    short: {
      en: 'Lush Rif mountains, natural pools and the striking God\'s Bridge rock arch.',
      fr: 'Montagnes verdoyantes du Rif, piscines naturelles et impressionnant Pont de Dieu.',
      ar: 'جبال الريف الخضراء وبرك طبيعية وجسر الله الصخري المذهل.'
    },
    description: {
      en: 'Inside Talassemtane National Park, about 30–40 km from Chefchaouen, Akchour offers river trails, swimming pools, the Grand Cascade and God\'s Bridge (Pont de Dieu) — a natural limestone arch roughly 25 m high. Trails are well used and scenic; expect rocky sections and stream crossings.',
      fr: 'Dans le parc national de Talassemtane, à environ 30–40 km de Chefchaouen, Akchour offre des sentiers au bord de la rivière, des bassins, la Grande Cascade et le Pont de Dieu — une arche calcaire d\'environ 25 m de haut.',
      ar: 'داخل منتزه تلاسمطان الوطني، على بعد حوالي 30–40 كم من شفشاون، يوفر أكدشور مسارات نهرية وبركاً والشلال الكبير وجسر الله — قوس كلسي طبيعي بارتفاع نحو 25 م.'
    },
    intro: {
      en: 'From Chefchaouen, shared grand taxis reach Akchour village in about 45 minutes. From the trailhead, God\'s Bridge is roughly 3–4 hours return (moderate); the Grand Cascade is longer (about 4–5 hours return). Combine both for a full day.',
      fr: 'Depuis Chefchaouen, des grands taxis partagés atteignent le village d\'Akchour en environ 45 minutes. Le Pont de Dieu fait environ 3–4 h aller-retour ; la Grande Cascade davantage.',
      ar: 'من شفشاون تصل سيارات الأجرة المشتركة إلى قرية أكدشور في نحو 45 دقيقة. جسر الله حوالي 3–4 ساعات ذهاباً وإياباً؛ الشلال الكبير أطول.'
    },
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1200&q=80',
      'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1200&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80'
    ],
    category: ['waterfall', 'hiking', 'mountains'],
    difficulty: 'easy',
    season: 'spring',
    seasonDetail: {
      en: 'Spring and early summer bring full waterfalls and pleasant temperatures. Summer is popular for swimming but can be busy. Winter trails may be muddy or slippery after rain. Shoulder seasons offer a quieter experience.',
      fr: 'Le printemps et le début de l\'été offrent des cascades abondantes et des températures agréables. L\'été est populaire pour la baignade mais peut être fréquenté.',
      ar: 'الربيع وأوائل الصيف يجلبان شلالات وافرة ودرجات حرارة لطيفة. الصيف شائع للسباحة لكنه قد يكون مزدحماً.'
    },
    duration: '1–2 days',
    priceFrom: 320,
    activities: [
      { name: { en: 'God\'s Bridge hike', fr: 'Randonnée Pont de Dieu', ar: 'تنزه جسر الله' }, difficulty: 'moderate', duration: '3–4 hrs return', desc: { en: 'Trail to the natural limestone arch spanning the river (~25 m high).', fr: 'Sentier jusqu\'à l\'arche calcaire naturelle (~25 m).', ar: 'مسار إلى القوس الكلسي الطبيعي (~25 م).' } },
      { name: { en: 'Grand Cascade', fr: 'Grande Cascade', ar: 'الشلال الكبير' }, difficulty: 'moderate', duration: '4–5 hrs return', desc: { en: 'Longer trail past smaller falls to the main waterfall and pools.', fr: 'Sentier plus long jusqu\'à la cascade principale et ses bassins.', ar: 'مسار أطول إلى الشلال الرئيسي والبرك.' } },
      { name: { en: 'Natural pool swimming', fr: 'Baignade dans les piscines', ar: 'السباحة في البرك الطبيعية' }, difficulty: 'easy', duration: 'Flexible', desc: { en: 'Clear pools along the river when conditions and water levels allow.', fr: 'Bassins clairs le long de la rivière selon les conditions.', ar: 'برك صافية على طول النهر حسب الظروف.' } },
      { name: { en: 'Nature photography', fr: 'Photographie nature', ar: 'تصوير الطبيعة' }, difficulty: 'easy', duration: 'Half / full day', desc: { en: 'Lush gorges, waterfalls and the dramatic rock arch.', fr: 'Gorges verdoyantes, cascades et arche spectaculaire.', ar: 'خوانق خضراء وشلالات وقوس صخري درامي.' } }
    ],
    attractions: [
      { name: { en: 'God\'s Bridge (Pont de Dieu)', fr: 'Pont de Dieu', ar: 'جسر الله' }, desc: { en: 'Natural stone arch ~25 m high and 10–12 m wide over the Oued Farda.', fr: 'Arche naturelle d\'environ 25 m de haut sur l\'Oued Farda.', ar: 'قوس طبيعي بارتفاع نحو 25 م فوق وادي فردة.' } },
      { name: { en: 'Grand Cascade', fr: 'Grande Cascade', ar: 'الشلال الكبير' }, desc: { en: 'Main waterfall reached by a longer riverside trail with swimming spots.', fr: 'Cascade principale accessible par un sentier plus long.', ar: 'الشلال الرئيسي يصل إليه مسار نهري أطول.' } },
      { name: { en: 'Talassemtane National Park', fr: 'Parc national de Talassemtane', ar: 'منتزه تلاسمطان' }, desc: { en: 'Protected Rif landscape of forests, peaks and rivers around Akchour.', fr: 'Paysage protégé du Rif autour d\'Akchour.', ar: 'مناظر الريف المحمية حول أكدشور.' } }
    ],
    practical: {
      en: 'From Chefchaouen: shared grand taxi ~45 min (often ~20–30 MAD per seat). Trailhead parking near the river. Wear grippy shoes; expect wet rocks. Food stalls near the start. Suggested: full day from Chefchaouen, or overnight in the blue city.',
      fr: 'Depuis Chefchaouen : grand taxi partagé ~45 min. Parking près de la rivière. Chaussures antidérapantes. Restauration près du départ. Idéal en journée complète depuis Chefchaouen.',
      ar: 'من شفشاون: تاكسي مشترك ~45 دقيقة. موقف قرب النهر. أحذية مانعة للانزلاق. طعام قرب البداية. مثالي ليوم كامل من شفشاون.'
    },
    whatToBring: { en: 'Grippy hiking shoes, swimsuit, towel, water, sun protection, cash for taxis and snacks.', fr: 'Chaussures adhérentes, maillot, serviette, eau, protection solaire, espèces.', ar: 'أحذية مانعة للانزلاق، ملابس سباحة، منشفة، ماء، حماية شمس، نقد.' }
  },
  {
    id: 'taghazout',
    name: { en: 'Taghazout Coast', fr: 'Côte de Taghazout', ar: 'ساحل تغازوت' },
    region: { en: 'Atlantic Coast · near Agadir · Morocco', fr: 'Côte atlantique · près d\'Agadir · Maroc', ar: 'الساحل الأطلسي · قرب أكادير · المغرب' },
    short: {
      en: 'Atlantic waves, surf culture, yoga and golden beaches north of Agadir.',
      fr: 'Vagues atlantiques, culture surf, yoga et plages dorées au nord d\'Agadir.',
      ar: 'أمواج الأطلسي وثقافة ركوب الأمواج ويوغا وشواطئ ذهبية شمال أكادير.'
    },
    description: {
      en: 'Taghazout is Morocco\'s best-known surf village. Consistent Atlantic swell, a relaxed vibe, surf schools, yoga shalas and a growing food scene make it ideal for a week by the sea — whether you surf daily or simply want sunsets and coastal walks.',
      fr: 'Taghazout est le village de surf le plus connu du Maroc. Houle atlantique régulière, ambiance détendue, écoles de surf, yoga et scène culinaire en croissance en font une destination idéale pour une semaine en bord de mer.',
      ar: 'تغازوت أشهر قرية لركوب الأمواج في المغرب. أمواج أطلسية منتظمة وأجواء مريحة ومدارس ركوب أمواج ويوغا ومشهد طعام متنامٍ تجعلها مثالية لأسبوع على الساحل.'
    },
    intro: {
      en: 'About 20 km north of Agadir. Easy access from Agadir airport. Surf peaks such as Anchor Point and Killer Point draw intermediate and advanced riders; beginners find softer beach breaks and lessons. Yoga and wellness options are widely available.',
      fr: 'Environ 20 km au nord d\'Agadir. Accès facile depuis l\'aéroport. Spots comme Anchor Point et Killer Point pour intermédiaires/avancés ; les débutants trouvent des beach breaks et des cours.',
      ar: 'حوالي 20 كم شمال أكادير. وصول سهل من المطار. نقاط مثل أنكور بوينت وكيلر بوينت للمستوى المتوسط/المتقدم؛ المبتدئون يجدون شواطئ أنعم ودروساً.'
    },
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=1200&q=80',
      'https://images.unsplash.com/photo-1455729552865-365f484e9b9c?w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
      'https://images.unsplash.com/photo-1476673553438-7a9b2c8b8c8a?w=1200&q=80'
    ],
    category: ['beach'],
    difficulty: 'easy',
    season: 'year_round',
    seasonDetail: {
      en: 'Surf is possible year-round; autumn through spring often brings the most consistent swell. Summer is warmer and popular for beach time and beginners. Winter can be cooler with stronger Atlantic conditions.',
      fr: 'Le surf est possible toute l\'année ; l\'automne au printemps offre souvent la houle la plus régulière. L\'été est plus chaud et populaire pour la plage.',
      ar: 'ركوب الأمواج ممكن على مدار السنة؛ الخريف إلى الربيع غالباً ما يجلب أكثر الأمواج انتظاماً. الصيف أدفأ وشائع للشاطئ.'
    },
    duration: '3–7 days',
    priceFrom: 580,
    activities: [
      { name: { en: 'Surf lessons & sessions', fr: 'Cours et sessions de surf', ar: 'دروس وجلسات ركوب الأمواج' }, difficulty: 'easy–moderate', duration: '2 hrs – full day', desc: { en: 'Schools for all levels; rental boards widely available.', fr: 'Écoles pour tous niveaux ; planches en location.', ar: 'مدارس لكل المستويات؛ ألواح للإيجار.' } },
      { name: { en: 'Yoga by the sea', fr: 'Yoga en bord de mer', ar: 'يوغا بجانب البحر' }, difficulty: 'easy', duration: '1–1.5 hrs', desc: { en: 'Morning and sunset classes in shalas and on terraces.', fr: 'Cours matin et coucher de soleil en shala ou en terrasse.', ar: 'حصص صباحية وعند الغروب في القاعات والشرفات.' } },
      { name: { en: 'Coastal walks', fr: 'Promenades côtières', ar: 'نزهات ساحلية' }, difficulty: 'easy', duration: '1–3 hrs', desc: { en: 'Clifftop and beach paths with Atlantic views.', fr: 'Sentiers de falaise et de plage avec vues atlantiques.', ar: 'مسارات منحدرات وشواطئ بإطلالات أطلسية.' } },
      { name: { en: 'Sunset sessions', fr: 'Sessions au coucher du soleil', ar: 'جلسات الغروب' }, difficulty: 'easy', duration: 'Evening', desc: { en: 'Watch the light fade over the Atlantic from beach or café terraces.', fr: 'Regarder le soleil se coucher sur l\'Atlantique.', ar: 'مشاهدة غروب الشمس على الأطلسي من الشاطئ أو المقاهي.' } }
    ],
    attractions: [
      { name: { en: 'Anchor Point', fr: 'Anchor Point', ar: 'أنكور بوينت' }, desc: { en: 'Well-known right-hand point break popular with intermediate and advanced surfers.', fr: 'Point break droit célèbre auprès des surfeurs intermédiaires et avancés.', ar: 'نقطة يمين شهيرة لراكبي الأمواج المتوسطين والمتقدمين.' } },
      { name: { en: 'Taghazout village', fr: 'Village de Taghazout', ar: 'قرية تغازوت' }, desc: { en: 'Surf shops, cafés, guesthouses and a laid-back main street.', fr: 'Boutiques de surf, cafés, maisons d\'hôtes et rue principale détendue.', ar: 'محلات ركوب أمواج ومقاهي وبيوت ضيافة وشارع رئيسي هادئ.' } },
      { name: { en: 'Nearby beaches', fr: 'Plages voisines', ar: 'شواطئ مجاورة' }, desc: { en: 'A string of sandy bays and points north and south of the village.', fr: 'Suite de baies sableuses et de points au nord et au sud du village.', ar: 'سلسلة خلجان رملية ونقاط شمال وجنوب القرية.' } }
    ],
    practical: {
      en: 'Agadir airport is the nearest hub (~30–40 min by road). Stay in guesthouses, surf camps or small hotels. Board rental and lessons are easy to arrange. Suggested stay: 5–7 days for a proper surf or wellness week.',
      fr: 'Aéroport d\'Agadir le plus proche (~30–40 min). Hébergement en maisons d\'hôtes, camps de surf ou petits hôtels. Location de planches et cours faciles. Séjour conseillé : 5–7 jours.',
      ar: 'مطار أكادير الأقرب (~30–40 دقيقة). الإقامة في بيوت ضيافة أو مخيمات ركوب أمواج أو فنادق صغيرة. تأجير الألواح والدروس سهلة. مدة مقترحة: 5–7 أيام.'
    },
    whatToBring: { en: 'Swimwear, rash vest or wetsuit (season dependent), sunscreen, flip-flops + trainers, light layers for evenings.', fr: 'Maillot, lycra ou combinaison selon la saison, crème solaire, tongs + baskets, couches légères pour le soir.', ar: 'ملابس سباحة، قميص أو بدلة حسب الموسم، واقي شمس، نعال + حذاء رياضي، طبقات خفيفة للمساء.' }
  },
  {
    id: 'ourika',
    name: { en: 'Ourika Valley', fr: 'Vallée de l\'Ourika', ar: 'وادي أوريكا' },
    region: { en: 'High Atlas foothills · near Marrakech · Morocco', fr: 'Contreforts du Haut Atlas · près de Marrakech · Maroc', ar: 'سفوح الأطلس الكبير · قرب مراكش · المغرب' },
    short: {
      en: 'Green valleys, waterfalls and mountain villages an easy day trip from Marrakech.',
      fr: 'Vallées vertes, cascades et villages de montagne en excursion d\'une journée depuis Marrakech.',
      ar: 'وديان خضراء وشلالات وقرى جبلية في رحلة يومية سهلة من مراكش.'
    },
    description: {
      en: 'Ourika is one of the most accessible High Atlas valleys from Marrakech. River walks, Setti Fatma waterfalls, terraced fields and Berber villages make it a classic half- or full-day escape when you want mountain air without a multi-day trek.',
      fr: 'L\'Ourika est l\'une des vallées du Haut Atlas les plus accessibles depuis Marrakech. Promenades au bord de la rivière, cascades de Setti Fatma, terrasses cultivées et villages berbères en font une escapade classique d\'une demi-journée ou d\'une journée.',
      ar: 'أوريكا من أكثر وديان الأطلس الكبير سهولة في الوصول من مراكش. نزهات نهرية وشلالات ستي فاطمة وحقول مدرجة وقرى أمازيغية تجعلها هروباً كلاسيكياً لنصف يوم أو يوم كامل.'
    },
    intro: {
      en: 'About 1–1.5 hours by road from Marrakech. Most visitors go as far as Setti Fatma for waterfall hikes and riverside lunch. Trails can be busy on weekends; start early for a quieter experience.',
      fr: 'Environ 1–1 h 30 de route depuis Marrakech. La plupart des visiteurs vont jusqu\'à Setti Fatma pour les cascades et un déjeuner au bord de l\'eau.',
      ar: 'حوالي 1–1.5 ساعة بالسيارة من مراكش. معظم الزوار يصلون إلى ستي فاطمة للتنزه عند الشلالات والغداء على ضفاف النهر.'
    },
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80'
    ],
    category: ['mountains', 'waterfall', 'hiking'],
    difficulty: 'easy',
    season: 'spring',
    seasonDetail: {
      en: 'Spring is especially beautiful with greenery and full streams. Summer is popular but hotter and busier. Autumn remains pleasant. Winter is quieter; higher paths can be cold or wet.',
      fr: 'Le printemps est particulièrement beau avec la verdure et les cours d\'eau pleins. L\'été est populaire mais plus chaud et fréquenté.',
      ar: 'الربيع جميل خاصة بالخضرة والمجاري الممتلئة. الصيف شائع لكنه أحر وأكثر ازدحاماً.'
    },
    duration: '1 day',
    priceFrom: 280,
    activities: [
      { name: { en: 'Setti Fatma waterfalls', fr: 'Cascades de Setti Fatma', ar: 'شلالات ستي فاطمة' }, difficulty: 'easy–moderate', duration: '2–4 hrs', desc: { en: 'Series of falls above the village; paths can be steep and rocky.', fr: 'Série de cascades au-dessus du village ; sentiers parfois raides.', ar: 'سلسلة شلالات فوق القرية؛ مسارات قد تكون شديدة الانحدار.' } },
      { name: { en: 'River valley walks', fr: 'Promenades en vallée', ar: 'نزهات في الوادي' }, difficulty: 'easy', duration: '1–3 hrs', desc: { en: 'Gentle paths along the Ourika river past terraces and villages.', fr: 'Sentiers doux le long de l\'Ourika entre terrasses et villages.', ar: 'مسارات لطيفة على طول نهر أوريكا بين المدرجات والقرى.' } },
      { name: { en: 'Local markets & lunch', fr: 'Marchés et déjeuner local', ar: 'أسواق وغداء محلي' }, difficulty: 'easy', duration: 'Flexible', desc: { en: 'Riverside restaurants and small markets in the valley villages.', fr: 'Restaurants au bord de l\'eau et petits marchés.', ar: 'مطاعم على ضفاف النهر وأسواق صغيرة.' } }
    ],
    attractions: [
      { name: { en: 'Setti Fatma', fr: 'Setti Fatma', ar: 'ستي فاطمة' }, desc: { en: 'Upper-valley village and starting point for the main waterfall trails.', fr: 'Village en amont et point de départ des sentiers de cascades.', ar: 'قرية أعلى الوادي ونقطة انطلاق مسارات الشلالات.' } },
      { name: { en: 'Ourika river terraces', fr: 'Terrasses de l\'Ourika', ar: 'مدرجات أوريكا' }, desc: { en: 'Cultivated slopes and traditional houses lining the valley.', fr: 'Pentes cultivées et maisons traditionnelles le long de la vallée.', ar: 'منحدرات مزروعة ومنازل تقليدية على طول الوادي.' } }
    ],
    practical: {
      en: 'Day trip from Marrakech by private driver, organised tour or shared transport. Wear good shoes for waterfall paths. Cash useful for lunch and small purchases. Suggested: full day from Marrakech.',
      fr: 'Excursion d\'une journée depuis Marrakech en chauffeur privé, circuit organisé ou transport partagé. Bonnes chaussures pour les cascades. Espèces utiles. Idéal en journée complète.',
      ar: 'رحلة يومية من مراكش بسائق خاص أو جولة منظمة أو نقل مشترك. أحذية جيدة لمسارات الشلالات. نقد مفيد. مثالي ليوم كامل.'
    },
    whatToBring: { en: 'Comfortable walking shoes, water, sun hat, light layers, cash.', fr: 'Chaussures de marche, eau, chapeau, couches légères, espèces.', ar: 'أحذية مشي مريحة، ماء، قبعة، طبقات خفيفة، نقد.' }
  },
  {
    id: 'rif',
    name: { en: 'Rif Mountains', fr: 'Montagnes du Rif', ar: 'جبال الريف' },
    region: { en: 'Northern Morocco · Mediterranean side', fr: 'Nord du Maroc · versant méditerranéen', ar: 'شمال المغرب · الجانب المتوسطي' },
    short: {
      en: 'Green peaks, Mediterranean views and quieter trails than the High Atlas.',
      fr: 'Sommets verts, vues méditerranéennes et sentiers plus tranquilles que le Haut Atlas.',
      ar: 'قمم خضراء وإطلالات متوسطية ومسارات أهدأ من الأطلس الكبير.'
    },
    description: {
      en: 'The Rif offers a different mountain character: more humidity, denser vegetation in places, and views toward the Mediterranean. Combined with bases such as Chefchaouen, it suits hikers who want scenery and culture without the high-altitude commitment of Toubkal.',
      fr: 'Le Rif offre un caractère montagnard différent : plus d\'humidité, une végétation parfois plus dense, et des vues vers la Méditerranée. Associé à des bases comme Chefchaouen, il convient aux randonneurs qui veulent paysages et culture sans l\'engagement d\'altitude du Toubkal.',
      ar: 'يوفر الريف طابعاً جبلياً مختلفاً: رطوبة أعلى ونباتات أكثف في أماكن وإطلالات نحو المتوسط. مع قواعد مثل شفشاون يناسب المتنزهين الذين يريدون مناظر وثقافة دون التزام ارتفاع توبقال.'
    },
    intro: {
      en: 'Chefchaouen is the best-known base. From there you can day-hike into nearby hills or combine with Akchour. Longer treks exist for those who want multi-day itineraries with village stays.',
      fr: 'Chefchaouen est la base la plus connue. De là, randonnées d\'une journée dans les collines ou combinaison avec Akchour. Des treks plus longs existent pour les séjours en villages.',
      ar: 'شفشاون أفضل قاعدة معروفة. منها تنزه يومي في التلال أو الجمع مع أكدشور. توجد رحلات أطول لإقامات في القرى.'
    },
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80'
    ],
    category: ['mountains', 'hiking'],
    difficulty: 'moderate',
    season: 'spring',
    seasonDetail: {
      en: 'Spring and autumn are ideal for hiking with mild temperatures and greener slopes. Summer is warmer; higher trails remain usable. Winter can be wet and muddy.',
      fr: 'Le printemps et l\'automne sont idéaux pour la randonnée. L\'été est plus chaud ; les sentiers d\'altitude restent praticables. L\'hiver peut être humide.',
      ar: 'الربيع والخريف مثاليان للتنزه. الصيف أدفأ؛ المسارات العالية تبقى قابلة للاستخدام. الشتاء قد يكون رطباً.'
    },
    duration: '2–5 days',
    priceFrom: 650,
    activities: [
      { name: { en: 'Hill walks from Chefchaouen', fr: 'Randonnées depuis Chefchaouen', ar: 'تنزه من شفشاون' }, difficulty: 'easy–moderate', duration: 'Half / full day', desc: { en: 'Trails into the surrounding hills with town and mountain views.', fr: 'Sentiers dans les collines avec vues sur la ville et les montagnes.', ar: 'مسارات في التلال بإطلالات على المدينة والجبال.' } },
      { name: { en: 'Village-to-village treks', fr: 'Treks de village en village', ar: 'رحلات من قرية إلى قرية' }, difficulty: 'moderate', duration: '2–4 days', desc: { en: 'Multi-day routes with overnight stays in rural communities.', fr: 'Itinéraires de plusieurs jours avec nuits en communautés rurales.', ar: 'مسارات متعددة الأيام مع مبيت في مجتمعات ريفية.' } },
      { name: { en: 'Nature photography', fr: 'Photographie nature', ar: 'تصوير الطبيعة' }, difficulty: 'easy', duration: 'Flexible', desc: { en: 'Green slopes, valleys and Mediterranean light.', fr: 'Pentes vertes, vallées et lumière méditerranéenne.', ar: 'منحدرات خضراء ووديان وضوء متوسطي.' } }
    ],
    attractions: [
      { name: { en: 'Chefchaouen', fr: 'Chefchaouen', ar: 'شفشاون' }, desc: { en: 'Famous blue-painted medina and the classic base for Rif exploration.', fr: 'Médina bleue célèbre et base classique pour explorer le Rif.', ar: 'المدينة الزرقاء الشهيرة والقاعدة الكلاسيكية لاستكشاف الريف.' } },
      { name: { en: 'Surrounding peaks & valleys', fr: 'Sommets et vallées environnants', ar: 'القمم والوديان المحيطة' }, desc: { en: 'Quieter trails than the High Atlas with distinctive northern character.', fr: 'Sentiers plus calmes que le Haut Atlas, caractère nordique distinct.', ar: 'مسارات أهدأ من الأطلس الكبير بطابع شمالي مميز.' } }
    ],
    practical: {
      en: 'Fly into Tangier or Tetouan, or travel overland from Fes/Casablanca. Stay in Chefchaouen and day-hike, or arrange multi-day treks with local guides. Suggested stay: 2–4 days.',
      fr: 'Vol vers Tanger ou Tétouan, ou trajet terrestre depuis Fès/Casablanca. Base à Chefchaouen pour randonnées à la journée, ou treks de plusieurs jours. Séjour conseillé : 2–4 jours.',
      ar: 'الطيران إلى طنجة أو تطوان، أو البر من فاس/الدار البيضاء. الإقامة في شفشاون للتنزه اليومي أو رحلات متعددة الأيام. مدة مقترحة: 2–4 أيام.'
    },
    whatToBring: { en: 'Hiking shoes, layers for changeable weather, rain shell, water, sun protection.', fr: 'Chaussures de randonnée, couches pour temps changeant, veste de pluie, eau, protection solaire.', ar: 'أحذية تنزه، طبقات لطقس متغير، معطف مطر، ماء، حماية شمس.' }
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

function getDestName(d) { return d.name[currentLang] || d.name.en; }
function getDestShort(d) { return d.short[currentLang] || d.short.en; }
function getDestDesc(d) { return d.description[currentLang] || d.description.en; }
function getDestIntro(d) { return (d.intro && (d.intro[currentLang] || d.intro.en)) || ''; }
function getDestSeason(d) { return (d.seasonDetail && (d.seasonDetail[currentLang] || d.seasonDetail.en)) || ''; }
function getDestPractical(d) { return (d.practical && (d.practical[currentLang] || d.practical.en)) || ''; }
function getDestBring(d) { return (d.whatToBring && (d.whatToBring[currentLang] || d.whatToBring.en)) || ''; }
function getAdvTitle(a) { return a.title[currentLang] || a.title.en; }
function tField(obj) { return obj ? (obj[currentLang] || obj.en || '') : ''; }
