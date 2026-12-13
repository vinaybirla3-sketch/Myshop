/* ==========================================================================
   Maa Bhagwati Beej Bhandar, Sanawad — Interactive Catalog & UI Logic
   ========================================================================== */

const BRANDS = [
  {
    id: 'IIL',
    fullName: 'Insecticides (India) Ltd.',
    desc: 'Leading crop protection insecticides, fungicides, herbicides, and bio-stimulants.'
  },
  {
    id: 'Tropical',
    fullName: 'Tropical Agrosystem India',
    desc: 'Plant growth promoters, bio-fertilizers, micronutrients, and crop protection.'
  },
  {
    id: 'Rasi Seeds',
    fullName: 'Rasi Seeds Pvt. Ltd.',
    desc: 'High-yielding BG-II cotton hybrids, hybrid maize, and vegetable seeds.'
  },
  {
    id: 'Sumil',
    fullName: 'Sumil (Sumitomo Chemical)',
    desc: 'Trusted insecticides, pre-emergence herbicides, and specialty crop nutrition.'
  },
  {
    id: 'Underwood',
    fullName: 'Underwood Agro & Bio-Care',
    desc: 'Humic-coated mycorrhiza bio-fertilizers, organic nutrition, and crop protection.'
  },
  {
    id: 'Bayer',
    fullName: 'Bayer CropScience',
    desc: 'Premium systemic crop protection, fungicides, and targeted weed control.'
  },
  {
    id: 'UPL',
    fullName: 'UPL Limited',
    desc: 'Broad-spectrum fungicides, sucking-pest control, and soil health inputs.'
  },
  {
    id: 'Syngenta',
    fullName: 'Syngenta India',
    desc: 'Advanced fungicides, hybrid maize & vegetable seeds, and foliar care.'
  },
  {
    id: 'Mahyco',
    fullName: 'Mahyco Seeds',
    desc: 'Certified hybrid cotton, wheat, soybean, and vegetable seeds for Nimar soils.'
  }
];

const PRODUCTS = [
  // IIL Products
  {
    id: 'iil-lethal-super',
    brand: 'IIL',
    name: 'Lethal Super 505',
    category: 'Insecticides & Herbicides',
    composition: 'Chlorpyriphos 50% + Cypermethrin 5% EC',
    description: 'Dual-action contact and stomach insecticide effective against bollworms, leaf folders, and stem borers in cotton and soybean.',
    crops: 'Cotton, Soybean, Paddy, Vegetables',
    packs: '250 ml, 500 ml, 1 L',
    stage: 'Vegetative & Boll/Pod Stage'
  },
  {
    id: 'iil-victor',
    brand: 'IIL',
    name: 'Victor (Imidacloprid 17.8% SL)',
    category: 'Insecticides & Herbicides',
    composition: 'Imidacloprid 17.8% SL Systemic Insecticide',
    description: 'Reliable systemic control against sucking pests such as aphids, jassids, thrips, and whiteflies.',
    crops: 'Cotton, Chilli, Okra, Wheat',
    packs: '100 ml, 250 ml, 500 ml, 1 L',
    stage: 'Early Vegetative & Sucking Pest Control'
  },
  {
    id: 'iil-pulsor',
    brand: 'IIL',
    name: 'Pulsor',
    category: 'Fungicides & PGR',
    composition: 'Thifluzamide 24% SC',
    description: 'Systemic fungicide offering long-duration protection against sheath blight and soil-borne fungal diseases.',
    crops: 'Soybean, Paddy, Groundnut, Potato',
    packs: '150 ml, 375 ml',
    stage: 'Preventive / Early Disease Onset'
  },
  {
    id: 'iil-hakama',
    brand: 'IIL',
    name: 'Hakama',
    category: 'Insecticides & Herbicides',
    composition: 'Quizalofop Ethyl 5% EC',
    description: 'Selective post-emergence herbicide for effective control of narrow-leaf grassy weeds in broad-leaf crops.',
    crops: 'Soybean, Cotton, Black Gram, Groundnut',
    packs: '250 ml, 500 ml, 1 L',
    stage: '15–25 Days After Sowing (2–4 Leaf Weed Stage)'
  },

  // Tropical Agrosystem Products
  {
    id: 'tropical-tag-steam',
    brand: 'Tropical',
    name: 'Tag Steam (Plant Tonic)',
    category: 'Fertilizers & Nutrients',
    composition: 'Amino Acids, Seaweed & Bio-Stimulant Blend',
    description: 'Boosts root development, flowering retention, and stress recovery during heat or irregular rainfall.',
    crops: 'Cotton, Soybean, Chilli, Wheat, Onion',
    packs: '250 ml, 500 ml, 1 L',
    stage: 'Pre-Flowering & Flowering Stage'
  },
  {
    id: 'tropical-tag-folder',
    brand: 'Tropical',
    name: 'Tag Folder',
    category: 'Fungicides & PGR',
    composition: 'Broad-Spectrum Systemic & Contact Fungicide',
    description: 'Helps protect crop foliage from leaf spot, blight, and powdery mildew for greener, healthier leaves.',
    crops: 'Chilli, Soybean, Cotton, Vegetables',
    packs: '250 g, 500 g, 1 kg',
    stage: 'Vegetative to Reproductive Stage'
  },
  {
    id: 'tropical-zinc-boron',
    brand: 'Tropical',
    name: 'Tropical Multi-Micronutrient Mix',
    category: 'Fertilizers & Nutrients',
    composition: 'Chelated Zinc, Boron, Iron & Magnesium',
    description: 'Corrects micronutrient deficiencies in black cotton soils, improving boll setting and grain weight.',
    crops: 'Cotton, Wheat, Chana, Maize, Chilli',
    packs: '500 g, 1 kg, 5 kg',
    stage: 'Vegetative Growth & Bud Formation'
  },
  {
    id: 'tropical-tag-baan',
    brand: 'Tropical',
    name: 'Tag-Baan',
    category: 'Insecticides & Herbicides',
    composition: 'Targeted Insect Control Formulation',
    description: 'Effective management of caterpillars and sucking pest complexes across Kharif and Rabi crops.',
    crops: 'Cotton, Soybean, Gram (Chana)',
    packs: '250 ml, 500 ml',
    stage: 'Pest Threshold Stage'
  },

  // Rasi Seeds Products
  {
    id: 'rasi-rch-659',
    brand: 'Rasi Seeds',
    name: 'Rasi RCH 659 BG-II Cotton',
    category: 'Hybrid Seeds',
    composition: 'Bollgard-II Bt Hybrid Cotton Seed',
    description: 'Popular Nimar-belt hybrid known for vigorous growth, big boll size, good picking quality, and strong tolerance to sucking pests.',
    crops: 'Cotton (Irrigated & Semi-Irrigated)',
    packs: '475 g Packet',
    stage: 'Kharif Sowing (May–June)'
  },
  {
    id: 'rasi-rch-773',
    brand: 'Rasi Seeds',
    name: 'Rasi RCH 773 BG-II Cotton',
    category: 'Hybrid Seeds',
    composition: 'High-Density Bollgard-II Cotton Hybrid',
    description: 'High boll retention and uniform maturity suitable for medium-to-heavy black soils in Khargone district.',
    crops: 'Cotton',
    packs: '475 g Packet',
    stage: 'Kharif Sowing'
  },
  {
    id: 'rasi-rmh-462',
    brand: 'Rasi Seeds',
    name: 'Rasi Hybrid Maize (RMH Series)',
    category: 'Hybrid Seeds',
    composition: 'High-Yield Single-Cross Hybrid Maize',
    description: 'Produces uniform, well-filled cobs with bright orange-yellow grains and strong lodging resistance.',
    crops: 'Maize (Kharif & Rabi)',
    packs: '4 kg, 5 kg Bag',
    stage: 'Sowing Season'
  },
  {
    id: 'rasi-veg-hybrids',
    brand: 'Rasi Seeds',
    name: 'Rasi Hybrid Chilli & Okra Seeds',
    category: 'Hybrid Seeds',
    composition: 'F1 Hybrid Vegetable Seeds',
    description: 'High-pungency, disease-tolerant chilli and tender dark-green bhindi hybrids suited for Nimar market demand.',
    crops: 'Chilli, Okra (Bhindi), Tomato',
    packs: '10 g, 50 g, 100 g',
    stage: 'Nursery & Direct Sowing'
  },

  // Sumil (Sumitomo) Products
  {
    id: 'sumil-sumimax',
    brand: 'Sumil',
    name: 'Sumi-Max',
    category: 'Insecticides & Herbicides',
    composition: 'Flumioxazin 50% SC Pre-Emergence Herbicide',
    description: 'Long-lasting pre-emergence control of broadleaf and grassy weeds in soybean and cotton fields.',
    crops: 'Soybean, Cotton',
    packs: '100 ml, 250 ml',
    stage: 'Within 0–2 Days of Sowing'
  },
  {
    id: 'sumil-danitol',
    brand: 'Sumil',
    name: 'Sumil Danitol',
    category: 'Insecticides & Herbicides',
    composition: 'Fenpropathrin 10% EC',
    description: 'Dual action against mites, whiteflies, and bollworms with quick knockdown activity.',
    crops: 'Cotton, Chilli, Brinjal, Okra',
    packs: '250 ml, 500 ml, 1 L',
    stage: 'Flowering & Fruiting Stage'
  },
  {
    id: 'sumil-naturedeep',
    brand: 'Sumil',
    name: 'Sumil Humic & Root Booster',
    category: 'Fertilizers & Nutrients',
    composition: 'Potassium Humate + Fulvic Organic Carbon',
    description: 'Improves soil aeration, white-root growth, and nutrient uptake efficiency of basal fertilizers.',
    crops: 'All Field & Horticultural Crops',
    packs: '500 g, 1 kg, 5 kg',
    stage: 'Basal / Drip / Early Drenching'
  },
  {
    id: 'sumil-progibb',
    brand: 'Sumil',
    name: 'Sumil Crop Growth Regulator',
    category: 'Fungicides & PGR',
    composition: 'Gibberellic Acid / Flower Booster Formulation',
    description: 'Promotes balanced vegetative vigor, uniform flowering, and improved fruit & boll size.',
    crops: 'Cotton, Onion, Chilli, Fruit Crops',
    packs: '100 ml, 250 ml, 500 ml',
    stage: 'Bud Initiation & Flowering'
  },

  // Underwood Products
  {
    id: 'underwood-tatva-gold',
    brand: 'Underwood',
    name: 'Underwood Tatva Gold',
    category: 'Fertilizers & Nutrients',
    composition: 'Organic Bio-Fertilizer & Plant Health Enhancer',
    description: 'Enriches soil fertility, accelerates root branching, and supports balanced vegetative growth and higher crop yield.',
    crops: 'Cotton, Soybean, Wheat, Chilli, Vegetables',
    packs: '1 kg, 4 kg, 5 kg',
    stage: 'Basal Dose & Early Vegetative Stage'
  },
  {
    id: 'underwood-mycorrhiza',
    brand: 'Underwood',
    name: 'Underwood Mycorrhiza Bio-Fertilizer',
    category: 'Fertilizers & Nutrients',
    composition: 'Humic-Coated Endomycorrhizal Granules',
    description: 'Expands active root zone for better phosphorus, micronutrient, and moisture absorption in black Nimar soils.',
    crops: 'Cotton, Maize, Soybean, Wheat, Onion',
    packs: '1 kg, 4 kg Bucket',
    stage: 'At Sowing / First Top Dressing'
  },
  {
    id: 'underwood-legnosis',
    brand: 'Underwood',
    name: 'Underwood Legnosis',
    category: 'Insecticides & Herbicides',
    composition: 'Systemic Crop Protection Insecticide',
    description: 'Targeted protection against damaging sucking pests and caterpillars to keep crop foliage clean and healthy.',
    crops: 'Cotton, Soybean, Chilli, Vegetables',
    packs: '100 ml, 250 ml, 500 ml',
    stage: 'Vegetative & Pest Threshold Stage'
  },
  {
    id: 'underwood-culture',
    brand: 'Underwood',
    name: 'Underwood Culture',
    category: 'Fungicides & PGR',
    composition: 'Broad-Spectrum Fungicide Formulation',
    description: 'Helps safeguard crops from leaf spots, blights, and soil-borne fungal infections during humid conditions.',
    crops: 'Chilli, Soybean, Onion, Wheat, Cotton',
    packs: '250 g, 500 g, 1 kg',
    stage: 'Preventive / Early Disease Onset'
  },

  // Bayer, UPL, Syngenta, Mahyco
  {
    id: 'bayer-confidor',
    brand: 'Bayer',
    name: 'Bayer Confidor',
    category: 'Insecticides & Herbicides',
    composition: 'Imidacloprid 17.8% SL',
    description: 'Trusted systemic protection against early-season jassids, aphids, and thrips in cotton and chilli.',
    crops: 'Cotton, Chilli, Okra, Mango',
    packs: '100 ml, 250 ml, 500 ml',
    stage: 'Early Sucking Pest Infestation'
  },
  {
    id: 'bayer-nativo',
    brand: 'Bayer',
    name: 'Bayer Nativo',
    category: 'Fungicides & PGR',
    composition: 'Tebuconazole 50% + Trifloxystrobin 25% WG',
    description: 'Broad-spectrum fungicide protecting crops against rust, leaf spot, and anthracnose while improving crop shine.',
    crops: 'Soybean, Wheat, Chilli, Maize',
    packs: '50 g, 100 g, 250 g',
    stage: 'Flowering & Pod/Grain Filling'
  },
  {
    id: 'upl-saaf',
    brand: 'UPL',
    name: 'UPL Saaf',
    category: 'Fungicides & PGR',
    composition: 'Carbendazim 12% + Mancozeb 63% WP',
    description: 'Popular dual-action fungicide for seed treatment and foliar spray against damping-off and leaf blights.',
    crops: 'Soybean, Chana, Chilli, Cotton, Wheat',
    packs: '100 g, 250 g, 500 g, 1 kg',
    stage: 'Seed Treatment & Preventive Spray'
  },
  {
    id: 'upl-ulala',
    brand: 'UPL',
    name: 'UPL Ulala',
    category: 'Insecticides & Herbicides',
    composition: 'Flonicamid 50% WG',
    description: 'Specialized systemic insecticide for rapid feeding cessation of whiteflies, aphids, and jassids in cotton.',
    crops: 'Cotton, Chilli, Okra',
    packs: '60 g, 150 g',
    stage: 'Mid-Season Sucking Pests'
  },
  {
    id: 'syngenta-amistar-top',
    brand: 'Syngenta',
    name: 'Syngenta Amistar Top',
    category: 'Fungicides & PGR',
    composition: 'Azoxystrobin 18.2% + Difenoconazole 11.4% SC',
    description: 'Premium fungicide delivering disease control plus greening effect for higher marketable yield.',
    crops: 'Chilli, Cotton, Soybean, Onion, Tomato',
    packs: '100 ml, 200 ml, 500 ml',
    stage: 'Preventive / Early Disease Appearance'
  },
  {
    id: 'mahyco-cotton-wheat',
    brand: 'Mahyco',
    name: 'Mahyco Hybrid Cotton & Wheat Seeds',
    category: 'Hybrid Seeds',
    composition: 'Certified High-Germination Seeds',
    description: 'Tested regional seed varieties selected for strong germination and drought resilience in Khargone district.',
    crops: 'Cotton, Wheat, Soybean',
    packs: '475 g / 20 kg / 40 kg',
    stage: 'Kharif & Rabi Sowing'
  }
];

const CROP_ADVISORY = {
  kharif: [
    {
      step: 'Stage 1 • Sowing & Basal Care',
      title: 'Seed Selection & Root Foundation',
      desc: 'Start with certified Rasi Seeds / Mahyco hybrids and strengthen early roots with Underwood Mycorrhiza and Sumi-Max weed control.',
      tags: ['Rasi Seeds', 'Underwood Mycorrhiza', 'Sumi-Max']
    },
    {
      step: 'Stage 2 • 15–35 Days After Sowing',
      title: 'Weed & Early Sucking Pest Control',
      desc: 'Control narrow-leaf weeds cleanly with IIL Hakama and manage early jassids/thrips using IIL Victor, Underwood Legnosis, or Bayer Confidor.',
      tags: ['IIL Hakama', 'IIL Victor', 'Underwood Legnosis']
    },
    {
      step: 'Stage 3 • Flowering & Boll/Pod Set',
      title: 'Nutrition Boost & Flower Retention',
      desc: 'Apply Tropical Tag Steam or Underwood Tatva Gold with Chelated Zinc & Boron to reduce flower drop in cotton and soybean.',
      tags: ['Tropical Tag Steam', 'Zinc & Boron', 'Underwood Tatva Gold']
    },
    {
      step: 'Stage 4 • Boll & Pod Protection',
      title: 'Bollworm, Whitefly & Blight Control',
      desc: 'Protect yield from bollworms and fungal leaf spots using IIL Lethal Super 505, UPL Ulala, Sumil Danitol, or Bayer Nativo.',
      tags: ['IIL Lethal Super 505', 'Sumil Danitol', 'Bayer Nativo']
    }
  ],
  rabi: [
    {
      step: 'Stage 1 • Pre-Sowing & Basal Dose',
      title: 'Soil Conditioning & Root Boost',
      desc: 'Prepare black soil with Underwood Tatva Gold, Underwood Mycorrhiza, and certified seeds for vigorous wheat and chana emergence.',
      tags: ['Underwood Tatva Gold', 'Mycorrhiza', 'Mahyco Seeds']
    },
    {
      step: 'Stage 2 • Crown Root & Tillering (21–30 DAS)',
      title: 'Root Stimulation & Micronutrients',
      desc: 'Apply Sumil Humic Root Booster and Tropical Multi-Micronutrients at first irrigation for dense wheat tillering.',
      tags: ['Sumil Humic', 'Tropical Micronutrients', 'Rasi Seeds']
    },
    {
      step: 'Stage 3 • Vegetative & Pod Initiation',
      title: 'Pod Borer & Wilt Prevention',
      desc: 'Safeguard Gram (Chana) and Onion from fungal wilt and caterpillar attack with Underwood Culture, UPL Saaf, IIL Pulsor, and Tropical Tag-Baan.',
      tags: ['Underwood Culture', 'UPL Saaf', 'Tropical Tag-Baan']
    },
    {
      step: 'Stage 4 • Grain & Bulb Filling',
      title: 'Clean Foliage & Heavy Grain Finish',
      desc: 'Maintain disease-free flag leaves and healthy onion bulbs using Syngenta Amistar Top and Tropical foliar tonics.',
      tags: ['Amistar Top', 'Tag Steam', 'Tag Folder']
    }
  ]
};

const TRANSLATIONS = {
  en: {
    topbarAddress: 'Sidhi Vinayak Complex, Utsav Hotel, Mortaka Chouraha, Sanawad, Khargone (M.P.)',
    mrRakesh: 'Mr. Rakesh Birla',
    mrMahesh: 'Mr. Mahesh Birla',
    shopName: 'Maa Bhagwati Beej Bhandar',
    shopSub: 'Sanawad, Khargone (M.P.)',
    navBrands: 'Brands',
    navProducts: 'Products',
    navCropGuide: 'Crop Guide',
    navOwners: 'Owners',
    navContact: 'Contact',
    callNow: 'Call Now',
    heroBadge: 'Trusted Agri-Input Store • Mortaka Chouraha, Sanawad',
    heroTitle: 'Maa Bhagwati Beej Bhandar',
    heroDesc:
      'Your reliable destination in Sanawad & Nimar region for genuine fertilizers, certified hybrid seeds, micronutrients, and crop protection from leading companies like IIL, Tropical, Rasi Seeds, Sumil, and Underwood.',
    trust1: '100% Genuine Sealed Packs',
    trust2: 'Kharif & Rabi Crop Guidance',
    trust3: 'Farmer-Friendly Pricing',
    exploreProducts: 'Explore Products',
    callPrefix: 'Call',
    visitStore: 'Store Address & Inquiry',
    cardTitle: 'Shop Details & Direct Contact',
    cardAddrLabel: 'Shop Address',
    cardOwnersLabel: 'Proprietors / Owners',
    cardBrandsLabel: 'Major Partner Companies',
    directions: 'Directions',
    brandsEyebrow: 'Authorized Agri-Input Brands',
    brandsTitle: 'Top Fertilizer, Seed & Crop Care Companies',
    brandsSubtitle:
      'Click any company below to filter our product catalog and explore genuine agricultural inputs stocked at Maa Bhagwati Beej Bhandar.',
    catalogEyebrow: 'Complete Store Catalog',
    catalogTitle: 'Fertilizers, Hybrid Seeds & Crop Protection',
    catalogSubtitle:
      'Search by product name, company (IIL, Tropical, Rasi Seeds, Sumil, Underwood, Bayer, UPL, Syngenta, Mahyco), or crop such as Cotton, Soybean, Wheat, Maize, or Chilli.',
    filterCatLabel: 'Filter by Category',
    filterBrandLabel: 'Filter by Company',
    whyEyebrow: 'Why Maa Bhagwati Beej Bhandar',
    whyTitle: 'Right Seed, Right Nutrition, Right Time',
    whySubtitle:
      'Every season in the Nimar belt brings different weather and pest challenges. Under the guidance of Mr. Rakesh Birla and Mr. Mahesh Birla, farmers receive authentic products and practical stage-wise recommendations.',
    guideEyebrow: 'Nimar Region Crop Calendar',
    guideTitle: 'Stage-Wise Fertilizer & Crop Care Guide',
    guideSubtitle:
      'Switch between Kharif and Rabi seasons to see essential nutrient and crop-protection stages supported by our product range.',
    ownersEyebrow: 'Meet the Proprietors',
    ownersTitle: 'Trusted Leadership at Maa Bhagwati Beej Bhandar',
    ownersSubtitle:
      'Reach out directly to our owners for seed selection advice, fertilizer availability, and wholesale or retail inquiries.',
    ownerRole1: 'Co-Owner & Agri-Input Advisor',
    ownerRole2: 'Co-Owner & Crop Protection Specialist',
    contactEyebrow: 'Visit or Message Us',
    contactTitle: 'Store Location & Quick Order Inquiry',
    contactSubtitle:
      'Visit our store at Mortaka Chouraha, Sanawad or send your product list directly to our WhatsApp number for quick availability and rate confirmation.',
    formTitle: 'Send Product / Rate Inquiry',
    formSubtitle:
      'Fill in your requirement below to send a formatted WhatsApp inquiry directly to Mr. Rakesh Birla or Mr. Mahesh Birla.',
    navGallery: 'Photos',
    adminBtn: 'Admin Login',
    galleryEyebrow: 'Store & Product Photos',
    galleryTitle: 'Shop Showcase & Product Pack Photos',
    gallerySubtitle:
      'Browse product pack reference photos, store pictures, and local crop results. Shop admins can upload current stock photos and field results anytime.'
  },
  hi: {
    topbarAddress: 'सिद्धि विनायक कॉम्प्लेक्स, उत्सव होटल, मोरटक्का चौराहा, सनावद, खरगोन (म.प्र.)',
    mrRakesh: 'श्री राकेश बिरला',
    mrMahesh: 'श्री महेश बिरला',
    shopName: 'माँ भगवती बीज भंडार',
    shopSub: 'सनावद, खरगोन (म.प्र.)',
    navBrands: 'कंपनियाँ',
    navProducts: 'उत्पाद',
    navCropGuide: 'फसल सलाह',
    navOwners: 'संचालक',
    navContact: 'संपर्क',
    callNow: 'कॉल करें',
    heroBadge: 'विश्वसनीय कृषि केंद्र • मोरटक्का चौराहा, सनावद',
    heroTitle: 'माँ भगवती बीज भंडार',
    heroDesc:
      'सनावद और निमाड़ क्षेत्र में IIL, Tropical, Rasi Seeds, Sumil और Underwood जैसी प्रमुख कंपनियों के असली खाद, प्रमाणित हाइब्रिड बीज, सूक्ष्म पोषक तत्व और कीटनाशक का भरोसेमंद केंद्र।',
    trust1: '100% असली कंपनी पैकिंग',
    trust2: 'खरीफ व रबी फसल मार्गदर्शन',
    trust3: 'किसान-हितैषी उचित मूल्य',
    exploreProducts: 'सभी उत्पाद देखें',
    callPrefix: 'कॉल करें',
    visitStore: 'पता और पूछताछ',
    cardTitle: 'दुकान विवरण एवं सीधा संपर्क',
    cardAddrLabel: 'दुकान का पता',
    cardOwnersLabel: 'संचालक / प्रोप्राइटर',
    cardBrandsLabel: 'प्रमुख पार्टनर कंपनियाँ',
    directions: 'मैप देखें',
    brandsEyebrow: 'अधिकृत कृषि कंपनियाँ',
    brandsTitle: 'प्रमुख खाद, बीज और फसल सुरक्षा ब्रांड्स',
    brandsSubtitle:
      'नीचे किसी भी कंपनी पर क्लिक करके माँ भगवती बीज भंडार में उपलब्ध उसके उत्पाद देखें।',
    catalogEyebrow: 'संपूर्ण उत्पाद सूची',
    catalogTitle: 'उर्वरक, हाइब्रिड बीज और फसल सुरक्षा',
    catalogSubtitle:
      'उत्पाद का नाम, कंपनी (IIL, Tropical, Rasi Seeds, Sumil, Underwood) या फसल (कपास, सोयाबीन, गेहूं, मक्का, मिर्च) से खोजें।',
    filterCatLabel: 'श्रेणी चुनें',
    filterBrandLabel: 'कंपनी चुनें',
    whyEyebrow: 'माँ भगवती बीज भंडार क्यों चुनें',
    whyTitle: 'सही बीज, सही पोषण, सही समय',
    whySubtitle:
      'श्री राकेश बिरला और श्री महेश बिरला के मार्गदर्शन में निमाड़ के किसानों को असली उत्पाद और फसल की अवस्था के अनुसार सटीक सलाह मिलती है।',
    guideEyebrow: 'निमाड़ फसल कैलेंडर',
    guideTitle: 'अवस्था-वार खाद और फसल सुरक्षा मार्गदर्शिका',
    guideSubtitle:
      'खरीफ और रबी मौसम के अनुसार अपनी फसल के लिए आवश्यक पोषण और सुरक्षा चरण देखें।',
    ownersEyebrow: 'हमारे संचालक',
    ownersTitle: 'माँ भगवती बीज भंडार का विश्वसनीय नेतृत्व',
    ownersSubtitle:
      'बीज चयन, खाद की उपलब्धता और थोक व फुटकर जानकारी के लिए सीधे हमारे संचालकों से बात करें।',
    ownerRole1: 'सह-संचालक एवं कृषि सलाहकार',
    ownerRole2: 'सह-संचालक एवं फसल सुरक्षा विशेषज्ञ',
    contactEyebrow: 'दुकान पर पधारें या संदेश भेजें',
    contactTitle: 'स्टोर का पता और त्वरित ऑर्डर पूछताछ',
    contactSubtitle:
      'मोरटक्का चौराहा, सनावद स्थित हमारी दुकान पर आएं या सीधे व्हाट्सएप पर अपनी आवश्यक सामग्री की सूची भेजें।',
    formTitle: 'उत्पाद और भाव पूछताछ भेजें',
    formSubtitle:
      'नीचे जानकारी भरें और सीधे श्री राकेश बिरला या श्री महेश बिरला को व्हाट्सएप पर संदेश भेजें।',
    navGallery: 'फ़ोटो गैलरी',
    adminBtn: 'एडमिन लॉगिन',
    galleryEyebrow: 'दुकान व उत्पाद फ़ोटो',
    galleryTitle: 'दुकान और उत्पाद पैक की तस्वीरें',
    gallerySubtitle:
      'उत्पाद पैक की पहचान वाली तस्वीरें, दुकान और खेतों की तस्वीरें देखें। एडमिन मौजूदा स्टॉक और फसल की नई तस्वीरें जोड़ सकते हैं।'
  }
};

// State
let activeCategory = 'All';
let activeBrand = 'All';
let searchQuery = '';
let activeSeason = 'kharif';
let currentLang = 'en';
let activeGalleryCat = 'All';
let uploadedPhotos = [];
let adminSession = { authenticated: false, username: null };
let selectedUploadDataUrl = '';

const DEFAULT_SHOWCASE_PHOTOS = [
  {
    id: 'default-store-farmland',
    title: 'Nimar Cotton & Soybean Belt — Sanawad',
    category: 'Field & Crop Result',
    caption: 'Healthy Kharif crops supported with genuine seeds and balanced crop nutrition from Maa Bhagwati Beej Bhandar.',
    url: 'assets/hero-farmland.jpg',
    createdAt: 'Store Showcase',
    isDefault: true
  },
  {
    id: 'default-seeds-nutrients',
    title: 'Hybrid Seeds & Crop Inputs — Showcase',
    category: 'Product Showcase',
    caption: 'A representative seed and crop-input assortment. Individual product packs vary by brand and stock.',
    url: 'assets/agri-showcase.jpg',
    createdAt: 'Store Showcase',
    isDefault: true
  }
];

const DEFAULT_PRODUCT_PHOTOS = [
  {
    id: 'product-photo-iil-lethal-super',
    productId: 'iil-lethal-super',
    title: 'Lethal Super 505 pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/iil-lethal-super.webp',
    sourceUrl: 'https://agribegri.com/products/lethal-super-505-insecticide.php',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-iil-victor',
    productId: 'iil-victor',
    title: 'IIL Victor pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/iil-victor.webp',
    sourceUrl: 'https://agribegri.com/products/buy-iil-victor-imidacloprid-178-sl-insecticide-online.php',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-iil-pulsor',
    productId: 'iil-pulsor',
    title: 'IIL Pulsor pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/iil-pulsor.webp',
    sourceUrl: 'https://www.kisanshop.in/product/iil-pulsor-fungicide-thifluzamide-24-sc-fungicide',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-iil-hakama',
    productId: 'iil-hakama',
    title: 'IIL Hakama pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/iil-hakama.png',
    sourceUrl: 'https://agroshopy.com/index.php?product_id=682&route=product%2Fproduct',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-rasi-rch-659',
    productId: 'rasi-rch-659',
    title: 'Rasi RCH 659 BG-II seed pack',
    category: 'Product Pack',
    caption: 'Seed pack photo for product identification. Confirm current variety and pack size with the shop.',
    url: 'assets/product-photos/rasi-rch-659.png',
    sourceUrl: 'https://www.desikheti.com/collections/rasi-seeds-cotton-seeds-buy-online',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-rasi-rch-773',
    productId: 'rasi-rch-773',
    title: 'Rasi RCH 773 BG-II seed pack',
    category: 'Product Pack',
    caption: 'Seed pack photo for product identification. Confirm current variety and pack size with the shop.',
    url: 'assets/product-photos/rasi-rch-773.webp',
    sourceUrl: 'https://www.kisanshop.in/product/rasi-rch-773-bg-ii-hybrid-cotton-seeds',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-rasi-rmh-series',
    productId: 'rasi-rmh-462',
    title: 'RMH 3456 hybrid maize seed pack',
    category: 'Product Pack',
    caption: 'Pack photo provided for this catalog listing. Confirm current stock and pack size with the shop.',
    url: 'assets/product-photos/rasi-rmh-series.webp',
    createdAt: 'Store reference'
  },
  {
    id: 'product-photo-sumil-sumimax',
    productId: 'sumil-sumimax',
    title: 'Sumi-Max pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/sumil-sumimax.webp',
    sourceUrl: 'https://www.bighaat.com/products/sumi-max',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-sumil-danitol',
    productId: 'sumil-danitol',
    title: 'Danitol pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/sumil-danitol.jpg',
    sourceUrl: 'https://farme.in/category/Insecticide',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-sumil-naturedeep',
    productId: 'sumil-naturedeep',
    title: 'Nature Deep pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/sumil-naturedeep.jpg',
    sourceUrl: 'https://cultree.in/products/sumitomo-nature-deep-mycorrhizae-plant-growth-regulator',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-sumil-progibb',
    productId: 'sumil-progibb',
    title: 'ProGibb pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/sumil-progibb.webp',
    sourceUrl: 'https://www.bighaat.com/products/progibb-gibberellic-acid',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-underwood-legnosis',
    productId: 'underwood-legnosis',
    title: 'Underwood LeGnosis pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/underwood-legnosis.jpg',
    sourceUrl: 'https://www.tradeindia.com/products/the-underwood-legnosis-systemic-insecticide-9875833.html',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-bayer-confidor',
    productId: 'bayer-confidor',
    title: 'Bayer Confidor pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/bayer-confidor.png',
    sourceUrl: 'https://kisancenter.com/product/bayer-confidor-insecticide-imidacloprid-178-sl/217801',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-bayer-nativo',
    productId: 'bayer-nativo',
    title: 'Bayer Nativo pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/bayer-nativo.jpg',
    sourceUrl: 'https://www.bayercropscience.in/en/protect-crops/fungicides/nativo',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-upl-saaf',
    productId: 'upl-saaf',
    title: 'UPL Saaf pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/upl-saaf.png',
    sourceUrl: 'https://www.agriplexindia.com/products/upl-saaf-fungicide',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-upl-ulala',
    productId: 'upl-ulala',
    title: 'UPL Ulala pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/upl-ulala.png',
    sourceUrl: 'https://www.mystore.in/en/product/upl-ulala-4',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-syngenta-amistar-top',
    productId: 'syngenta-amistar-top',
    title: 'Syngenta Amistar Top pack',
    category: 'Product Pack',
    caption: 'Pack photo for product identification. Confirm available pack sizes with the shop.',
    url: 'assets/product-photos/syngenta-amistar-top.webp',
    sourceUrl: 'https://www.bighaat.com/products/amistar-top-fungicide',
    createdAt: 'Catalog reference'
  },
  {
    id: 'product-photo-mahyco-seeds',
    productId: 'mahyco-cotton-wheat',
    title: 'Mahyco seed pack collection',
    category: 'Product Pack',
    caption: 'Mahyco seed range photo. Ask the shop which varieties and pack sizes are in stock.',
    url: 'assets/product-photos/mahyco-seed-collection.jpg',
    sourceUrl: 'https://www.mahyco.com/',
    createdAt: 'Catalog reference'
  }
];

// DOM Elements
const brandsGrid = document.getElementById('brandsGrid');
const brandFilters = document.getElementById('brandFilters');
const categoryFilters = document.getElementById('categoryFilters');
const productSearch = document.getElementById('productSearch');
const productsGrid = document.getElementById('productsGrid');
const resultsCount = document.getElementById('resultsCount');
const emptyState = document.getElementById('emptyState');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const advisoryGrid = document.getElementById('advisoryGrid');
const seasonTabs = document.querySelectorAll('.season-tab');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const langBtns = document.querySelectorAll('.lang-toggle__btn');

// Modal Elements
const productModal = document.getElementById('productModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalBrand = document.getElementById('modalBrand');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalComposition = document.getElementById('modalComposition');
const modalDesc = document.getElementById('modalDesc');
const modalCrops = document.getElementById('modalCrops');
const modalPacks = document.getElementById('modalPacks');
const modalStage = document.getElementById('modalStage');
const modalWhatsAppBtn = document.getElementById('modalWhatsAppBtn');
const modalFillFormBtn = document.getElementById('modalFillFormBtn');
const modalPhotoWrap = document.getElementById('modalPhotoWrap');
const modalPhotoImg = document.getElementById('modalPhotoImg');

// Form & Toast Elements
const inquiryForm = document.getElementById('inquiryForm');
const sendMaheshBtn = document.getElementById('sendMaheshBtn');
const copyInquiryBtn = document.getElementById('copyInquiryBtn');
const toastEl = document.getElementById('toast');

// Gallery & Admin Elements
const galleryGrid = document.getElementById('galleryGrid');
const galleryCategoryFilters = document.getElementById('galleryCategoryFilters');
const navAdminBtn = document.getElementById('navAdminBtn');
const galleryAdminBtn = document.getElementById('galleryAdminBtn');
const footerAdminBtn = document.getElementById('footerAdminBtn');

const adminLoginModal = document.getElementById('adminLoginModal');
const closeAdminLoginBtn = document.getElementById('closeAdminLoginBtn');
const adminLoginForm = document.getElementById('adminLoginForm');
const loginErrorBox = document.getElementById('loginErrorBox');

const adminPanelModal = document.getElementById('adminPanelModal');
const closeAdminPanelBtn = document.getElementById('closeAdminPanelBtn');
const adminUserLabel = document.getElementById('adminUserLabel');
const adminLogoutBtn = document.getElementById('adminLogoutBtn');
const adminTabs = document.querySelectorAll('[data-admin-tab]');
const adminTabUpload = document.getElementById('adminTabUpload');
const adminTabManage = document.getElementById('adminTabManage');
const adminTabPassword = document.getElementById('adminTabPassword');
const adminPhotoCount = document.getElementById('adminPhotoCount');
const adminPhotoList = document.getElementById('adminPhotoList');

const uploadDropzone = document.getElementById('uploadDropzone');
const photoFileInput = document.getElementById('photoFileInput');
const uploadPreviewBox = document.getElementById('uploadPreviewBox');
const uploadPreviewImg = document.getElementById('uploadPreviewImg');
const photoUploadForm = document.getElementById('photoUploadForm');
const photoProductSelect = document.getElementById('photoProductSelect');
const uploadErrorBox = document.getElementById('uploadErrorBox');
const uploadSubmitBtn = document.getElementById('uploadSubmitBtn');

const changePasswordForm = document.getElementById('changePasswordForm');
const pwErrorBox = document.getElementById('pwErrorBox');

const photoLightboxModal = document.getElementById('photoLightboxModal');
const closeLightboxBtn = document.getElementById('closeLightboxBtn');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCat = document.getElementById('lightboxCat');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCaption = document.getElementById('lightboxCaption');

let selectedModalProduct = null;
let toastTimer = null;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3000);
}

function renderBrands() {
  brandsGrid.innerHTML = BRANDS.map((brand) => {
    const count = PRODUCTS.filter((p) => p.brand === brand.id).length;
    return `
      <button type="button" class="brand-card" data-select-brand="${brand.id}">
        <div class="brand-card__top">
          <span class="brand-card__badge">${brand.id}</span>
          <span class="brand-card__count">${count} ${count === 1 ? 'Product' : 'Products'}</span>
        </div>
        <div class="brand-card__full">${brand.fullName}</div>
        <p class="brand-card__desc">${brand.desc}</p>
      </button>
    `;
  }).join('');

  // Render Brand Filter Pills
  const brandButtons = ['All', ...BRANDS.map((b) => b.id)];
  brandFilters.innerHTML = brandButtons
    .map(
      (b) => `
      <button type="button" class="filter-pill filter-pill--brand ${b === activeBrand ? 'active' : ''}" data-brand="${b}">
        ${b === 'All' ? 'All Brands' : b}
      </button>
    `
    )
    .join('');
}

function renderProducts() {
  const query = searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesBrand = activeBrand === 'All' || item.brand === activeBrand;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.brand.toLowerCase().includes(query) ||
      item.composition.toLowerCase().includes(query) ||
      item.crops.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);

    return matchesCategory && matchesBrand && matchesQuery;
  });

  resultsCount.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} products`;

  if (filtered.length === 0) {
    productsGrid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  productsGrid.innerHTML = filtered
    .map((product) => {
      const linkedPhoto = uploadedPhotos.find((ph) => ph.productId === product.id);
      const productPhoto = linkedPhoto || DEFAULT_PRODUCT_PHOTOS.find((ph) => ph.productId === product.id);
      const waMsg = encodeURIComponent(
        `Namaste Maa Bhagwati Beej Bhandar, I want to enquire about ${product.name} (${product.brand}). Please share availability and rate.`
      );
      return `
        <article class="product-card">
          <div>
            ${
              productPhoto
                ? `<div class="product-card__photo" data-open-lightbox="${escapeHtml(productPhoto.id)}">
                     <img src="${escapeHtml(productPhoto.url)}" alt="${escapeHtml(productPhoto.title || product.name)}" loading="lazy" />
                   </div>`
                : ''
            }
            <div class="product-card__head">
              <span class="product-badge-brand">${product.brand}</span>
              <span class="product-badge-cat">${product.category}</span>
            </div>
            <h3 class="product-card__title">${product.name}</h3>
            <div class="product-card__comp">${product.composition}</div>
            <p class="product-card__desc">${product.description}</p>
          </div>

          <div>
            <div class="product-card__meta">
              <div class="product-card__meta-row">
                <span>Crops</span>
                <span>${product.crops}</span>
              </div>
              <div class="product-card__meta-row">
                <span>Pack Size</span>
                <span>${product.packs}</span>
              </div>
            </div>

            <div class="product-card__actions" style="margin-top: 14px;">
              <button type="button" class="btn btn--outline btn--sm" data-open-product="${product.id}">
                Details
              </button>
              <a href="https://wa.me/919826461251?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">
                Enquire
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderAdvisory() {
  const stages = CROP_ADVISORY[activeSeason] || [];
  advisoryGrid.innerHTML = stages
    .map(
      (item) => `
      <article class="advisory-card">
        <span class="advisory-card__step">${item.step}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="advisory-card__tags">
          ${item.tags.map((t) => `<span>${t}</span>`).join('')}
        </div>
      </article>
    `
    )
    .join('');
}

function updateBrandPillActiveState() {
  brandFilters.querySelectorAll('[data-brand]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.brand === activeBrand);
  });
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const linkedPhoto = uploadedPhotos.find((ph) => ph.productId === product.id);
  const productPhoto = linkedPhoto || DEFAULT_PRODUCT_PHOTOS.find((ph) => ph.productId === product.id);
  if (productPhoto && modalPhotoWrap && modalPhotoImg) {
    modalPhotoImg.src = productPhoto.url;
    modalPhotoImg.alt = productPhoto.title || product.name;
    modalPhotoWrap.style.display = 'block';
  } else if (modalPhotoWrap) {
    modalPhotoWrap.style.display = 'none';
  }

  selectedModalProduct = product;
  modalBrand.textContent = product.brand;
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalComposition.textContent = product.composition;
  modalDesc.textContent = product.description;
  modalCrops.textContent = product.crops;
  modalPacks.textContent = product.packs;
  modalStage.textContent = product.stage;

  const waMsg = encodeURIComponent(
    `Namaste Maa Bhagwati Beej Bhandar, I need details and pricing for ${product.name} (${product.brand}).`
  );
  modalWhatsAppBtn.href = `https://wa.me/919826461251?text=${waMsg}`;

  productModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  productModal.classList.remove('open');
  document.body.style.overflow = '';
}

function getAllDisplayPhotos() {
  return [...uploadedPhotos, ...DEFAULT_PRODUCT_PHOTOS, ...DEFAULT_SHOWCASE_PHOTOS];
}

function renderGallery() {
  const allPhotos = getAllDisplayPhotos();
  const filtered = allPhotos.filter(
    (ph) => activeGalleryCat === 'All' || ph.category === activeGalleryCat
  );

  if (filtered.length === 0) {
    galleryGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <h3>No photos in this category yet</h3>
        <p>Shop admins can sign in using "Admin: Add / Manage Photos" to upload photos here.</p>
      </div>
    `;
    return;
  }

  galleryGrid.innerHTML = filtered
    .map((ph) => {
      const linkedProduct = ph.productId ? PRODUCTS.find((p) => p.id === ph.productId) : null;
      return `
        <article class="gallery-card">
          <div class="gallery-card__media" data-open-lightbox="${escapeHtml(ph.id)}">
            <img src="${escapeHtml(ph.url)}" alt="${escapeHtml(ph.title)}" loading="lazy" />
            <span class="gallery-card__cat">${escapeHtml(ph.category)}</span>
          </div>
          <div class="gallery-card__body">
            <h3 class="gallery-card__title">${escapeHtml(ph.title)}</h3>
            ${ph.caption ? `<p class="gallery-card__caption">${escapeHtml(ph.caption)}</p>` : ''}
            <div class="gallery-card__footer">
              <span>${linkedProduct ? `Product: ${escapeHtml(linkedProduct.name)}` : 'Maa Bhagwati Beej Bhandar'}</span>
              <span>${escapeHtml(ph.createdAt || '')}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderAdminPhotoList() {
  adminPhotoCount.textContent = String(uploadedPhotos.length);
  if (uploadedPhotos.length === 0) {
    adminPhotoList.innerHTML = `
      <div class="empty-state">
        <h3>No admin-uploaded photos yet</h3>
        <p>Switch to the "Upload New Photo" tab to add your first store or product photo.</p>
      </div>
    `;
    return;
  }

  adminPhotoList.innerHTML = uploadedPhotos
    .map((ph) => {
      const linkedProduct = ph.productId ? PRODUCTS.find((p) => p.id === ph.productId) : null;
      return `
        <div class="admin-photo-item">
          <img src="${escapeHtml(ph.url)}" alt="${escapeHtml(ph.title)}" />
          <div class="admin-photo-item__info">
            <div class="admin-photo-item__title">${escapeHtml(ph.title)}</div>
            <div class="admin-photo-item__meta">
              ${escapeHtml(ph.category)}${linkedProduct ? ` • Linked to ${escapeHtml(linkedProduct.name)}` : ''} • ${escapeHtml(ph.createdAt)}
            </div>
          </div>
          <button type="button" class="btn btn--danger btn--sm" data-delete-photo="${escapeHtml(ph.id)}">
            Delete
          </button>
        </div>
      `;
    })
    .join('');
}

function populateProductSelect() {
  const options = PRODUCTS.map(
    (p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.brand)} — ${escapeHtml(p.name)}</option>`
  ).join('');
  photoProductSelect.innerHTML = `<option value="">None (Gallery Showcase Only)</option>${options}`;
}

function openLightbox(photoId) {
  const photo = getAllDisplayPhotos().find((p) => p.id === photoId);
  if (!photo) return;
  lightboxImg.src = photo.url;
  lightboxImg.alt = photo.title;
  lightboxCat.textContent = photo.category;
  lightboxTitle.textContent = photo.title;
  lightboxCaption.textContent = photo.caption || '';
  photoLightboxModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  photoLightboxModal.classList.remove('open');
  document.body.style.overflow = '';
}

function updateAdminButtonsUI() {
  const label = adminSession.authenticated ? 'Admin Panel (Add Photos)' : 'Admin Login';
  if (navAdminBtn) navAdminBtn.querySelector('span').textContent = label;
  if (galleryAdminBtn) {
    galleryAdminBtn.textContent = adminSession.authenticated
      ? '+ Admin: Upload / Manage Photos'
      : '+ Admin: Add / Manage Photos';
  }
  if (adminUserLabel && adminSession.username) {
    adminUserLabel.textContent = adminSession.username;
  }
}

function openAdminEntry() {
  if (adminSession.authenticated) {
    renderAdminPhotoList();
    adminPanelModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  } else {
    loginErrorBox.classList.remove('show');
    adminLoginModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeAdminModals() {
  adminLoginModal.classList.remove('open');
  adminPanelModal.classList.remove('open');
  document.body.style.overflow = '';
}

async function fetchPhotosFromServer() {
  try {
    const res = await fetch('/api/photos', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data.photos)) {
      uploadedPhotos = data.photos;
      renderGallery();
      renderProducts();
      renderAdminPhotoList();
    }
  } catch {
    // Offline/static fallback: keep empty uploadedPhotos and show default showcase
  }
}

async function checkAdminSession() {
  try {
    const res = await fetch('/api/session', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    adminSession = {
      authenticated: Boolean(data.authenticated),
      username: data.username || null
    };
    updateAdminButtonsUI();
  } catch {
    // Ignore when not served by backend
  }
}

function handleSelectedImageFile(file) {
  uploadErrorBox.classList.remove('show');
  if (!file) return;

  const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    uploadErrorBox.textContent = 'Please select a valid JPG, PNG, or WEBP image.';
    uploadErrorBox.classList.add('show');
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    uploadErrorBox.textContent = 'Image is larger than 5 MB. Please choose a smaller photo.';
    uploadErrorBox.classList.add('show');
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    selectedUploadDataUrl = String(reader.result || '');
    uploadPreviewImg.src = selectedUploadDataUrl;
    uploadPreviewBox.classList.add('show');
  };
  reader.readAsDataURL(file);
}

function buildInquiryText() {
  const name = document.getElementById('farmerName').value.trim();
  const phone = document.getElementById('farmerPhone').value.trim();
  const village = document.getElementById('farmerVillage').value.trim();
  const brand = document.getElementById('inquiryBrand').value;
  const msg = document.getElementById('inquiryMessage').value.trim();

  return [
    'Namaste Maa Bhagwati Beej Bhandar (Sanawad),',
    `Name: ${name || '-'}`,
    `Mobile: ${phone || '-'}`,
    village ? `Village/Tehsil: ${village}` : null,
    `Company/Category: ${brand}`,
    `Requirement: ${msg || '-'}`
  ]
    .filter(Boolean)
    .join('\n');
}

function sendWhatsAppInquiry(phoneWithCode) {
  if (!inquiryForm.reportValidity()) return;
  const text = encodeURIComponent(buildInquiryText());
  window.open(`https://wa.me/${phoneWithCode}?text=${text}`, '_blank', 'noopener,noreferrer');
  showToast('Opening WhatsApp with your inquiry...');
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  langBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
}

// Event Listeners
brandsGrid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-select-brand]');
  if (!card) return;
  activeBrand = card.dataset.selectBrand;
  updateBrandPillActiveState();
  renderProducts();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  showToast(`Showing ${activeBrand} products`);
});

brandFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-brand]');
  if (!btn) return;
  activeBrand = btn.dataset.brand;
  updateBrandPillActiveState();
  renderProducts();
});

categoryFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-category]');
  if (!btn) return;
  activeCategory = btn.dataset.category;
  categoryFilters.querySelectorAll('[data-category]').forEach((b) => {
    b.classList.toggle('active', b.dataset.category === activeCategory);
  });
  renderProducts();
});

productSearch.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

resetFiltersBtn.addEventListener('click', () => {
  activeCategory = 'All';
  activeBrand = 'All';
  searchQuery = '';
  productSearch.value = '';
  categoryFilters.querySelectorAll('[data-category]').forEach((b) => {
    b.classList.toggle('active', b.dataset.category === 'All');
  });
  updateBrandPillActiveState();
  renderProducts();
});

productsGrid.addEventListener('click', (e) => {
  const photoTrigger = e.target.closest('[data-open-lightbox]');
  if (photoTrigger) {
    openLightbox(photoTrigger.dataset.openLightbox);
    return;
  }
  const btn = e.target.closest('[data-open-product]');
  if (!btn) return;
  openProductModal(btn.dataset.openProduct);
});

galleryCategoryFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-gallery-cat]');
  if (!btn) return;
  activeGalleryCat = btn.dataset.galleryCat;
  galleryCategoryFilters.querySelectorAll('[data-gallery-cat]').forEach((b) => {
    b.classList.toggle('active', b.dataset.galleryCat === activeGalleryCat);
  });
  renderGallery();
});

galleryGrid.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-lightbox]');
  if (!trigger) return;
  openLightbox(trigger.dataset.openLightbox);
});

closeLightboxBtn.addEventListener('click', closeLightbox);
photoLightboxModal.addEventListener('click', (e) => {
  if (e.target === photoLightboxModal) closeLightbox();
});

[navAdminBtn, galleryAdminBtn, footerAdminBtn].forEach((btn) => {
  if (btn) btn.addEventListener('click', openAdminEntry);
});

closeAdminLoginBtn.addEventListener('click', closeAdminModals);
closeAdminPanelBtn.addEventListener('click', closeAdminModals);
adminLoginModal.addEventListener('click', (e) => {
  if (e.target === adminLoginModal) closeAdminModals();
});
adminPanelModal.addEventListener('click', (e) => {
  if (e.target === adminPanelModal) closeAdminModals();
});

adminTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.adminTab;
    adminTabs.forEach((t) => t.classList.toggle('active', t.dataset.adminTab === target));
    adminTabUpload.hidden = target !== 'upload';
    adminTabManage.hidden = target !== 'manage';
    adminTabPassword.hidden = target !== 'password';
    if (target === 'manage') renderAdminPhotoList();
  });
});

photoFileInput.addEventListener('change', (e) => {
  handleSelectedImageFile(e.target.files?.[0]);
});

uploadDropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadDropzone.classList.add('dragover');
});
uploadDropzone.addEventListener('dragleave', () => {
  uploadDropzone.classList.remove('dragover');
});
uploadDropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadDropzone.classList.remove('dragover');
  handleSelectedImageFile(e.dataTransfer?.files?.[0]);
});

adminLoginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginErrorBox.classList.remove('show');
  const username = document.getElementById('adminUsername').value.trim();
  const password = document.getElementById('adminPassword').value;

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok) {
      loginErrorBox.textContent = data.error || 'Login failed.';
      loginErrorBox.classList.add('show');
      return;
    }

    adminSession = { authenticated: true, username: data.username || username };
    updateAdminButtonsUI();
    adminLoginForm.reset();
    adminLoginModal.classList.remove('open');
    renderAdminPhotoList();
    adminPanelModal.classList.add('open');
    showToast(`Welcome, ${adminSession.username}! You can now upload photos.`);
  } catch {
    loginErrorBox.textContent = 'Cannot reach server. Make sure server.py is running.';
    loginErrorBox.classList.add('show');
  }
});

adminLogoutBtn.addEventListener('click', async () => {
  try {
    await fetch('/api/logout', { method: 'POST' });
  } catch {
    // Ignore network errors on logout
  }
  adminSession = { authenticated: false, username: null };
  updateAdminButtonsUI();
  closeAdminModals();
  showToast('Logged out from Admin Photo Studio.');
});

photoUploadForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  uploadErrorBox.classList.remove('show');

  if (!selectedUploadDataUrl) {
    uploadErrorBox.textContent = 'Please select a photo file first.';
    uploadErrorBox.classList.add('show');
    return;
  }

  const title = document.getElementById('photoTitleInput').value.trim();
  const category = document.getElementById('photoCategoryInput').value;
  const productId = photoProductSelect.value;
  const caption = document.getElementById('photoCaptionInput').value.trim();

  uploadSubmitBtn.disabled = true;
  uploadSubmitBtn.textContent = 'Uploading...';

  try {
    const res = await fetch('/api/photos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        category,
        productId,
        caption,
        imageData: selectedUploadDataUrl
      })
    });
    const data = await res.json();
    if (!res.ok) {
      if (res.status === 401) {
        adminSession = { authenticated: false, username: null };
        updateAdminButtonsUI();
      }
      uploadErrorBox.textContent = data.error || 'Upload failed.';
      uploadErrorBox.classList.add('show');
      return;
    }

    uploadedPhotos.unshift(data.photo);
    photoUploadForm.reset();
    selectedUploadDataUrl = '';
    uploadPreviewBox.classList.remove('show');
    uploadPreviewImg.src = '';
    renderGallery();
    renderProducts();
    renderAdminPhotoList();
    showToast('Photo uploaded and published to the website!');
  } catch {
    uploadErrorBox.textContent = 'Upload failed. Please ensure server.py is running.';
    uploadErrorBox.classList.add('show');
  } finally {
    uploadSubmitBtn.disabled = false;
    uploadSubmitBtn.textContent = 'Upload & Publish Photo';
  }
});

adminPhotoList.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-delete-photo]');
  if (!btn) return;
  const photoId = btn.dataset.deletePhoto;
  btn.disabled = true;

  try {
    const res = await fetch(`/api/photos/${encodeURIComponent(photoId)}`, {
      method: 'DELETE'
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      showToast(data.error || 'Could not delete photo.');
      btn.disabled = false;
      return;
    }

    uploadedPhotos = uploadedPhotos.filter((p) => p.id !== photoId);
    renderGallery();
    renderProducts();
    renderAdminPhotoList();
    showToast('Photo removed.');
  } catch {
    showToast('Server error while deleting photo.');
    btn.disabled = false;
  }
});

changePasswordForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  pwErrorBox.classList.remove('show');
  const currentPassword = document.getElementById('currentPasswordInput').value;
  const newPassword = document.getElementById('newPasswordInput').value;

  try {
    const res = await fetch('/api/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword })
    });
    const data = await res.json();
    if (!res.ok) {
      pwErrorBox.textContent = data.error || 'Could not update password.';
      pwErrorBox.classList.add('show');
      return;
    }
    changePasswordForm.reset();
    showToast('Admin password updated successfully.');
  } catch {
    pwErrorBox.textContent = 'Server error while updating password.';
    pwErrorBox.classList.add('show');
  }
});

closeModalBtn.addEventListener('click', closeModal);
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (productModal.classList.contains('open')) closeModal();
    if (photoLightboxModal.classList.contains('open')) closeLightbox();
    if (adminLoginModal.classList.contains('open') || adminPanelModal.classList.contains('open')) {
      closeAdminModals();
    }
  }
});

modalFillFormBtn.addEventListener('click', () => {
  if (selectedModalProduct) {
    const msgField = document.getElementById('inquiryMessage');
    const addition = `${selectedModalProduct.name} (${selectedModalProduct.brand})`;
    msgField.value = msgField.value ? `${msgField.value}, ${addition}` : `Please share availability & rate for: ${addition}`;
    closeModal();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    showToast(`${selectedModalProduct.name} added to inquiry form`);
  }
});

seasonTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeSeason = tab.dataset.season;
    seasonTabs.forEach((t) => {
      const isSelected = t.dataset.season === activeSeason;
      t.classList.toggle('active', isSelected);
      t.setAttribute('aria-selected', String(isSelected));
    });
    renderAdvisory();
  });
});

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

langBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    applyLanguage(btn.dataset.lang);
  });
});

inquiryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  sendWhatsAppInquiry('919826461251');
});

sendMaheshBtn.addEventListener('click', () => {
  sendWhatsAppInquiry('919826552662');
});

copyInquiryBtn.addEventListener('click', async () => {
  if (!inquiryForm.reportValidity()) return;
  const text = buildInquiryText();
  try {
    await navigator.clipboard.writeText(text);
    showToast('Inquiry message copied! You can paste it in WhatsApp or SMS.');
  } catch {
    showToast('Please select and copy your message from the form.');
  }
});

// Initialize
document.getElementById('currentYear').textContent = new Date().getFullYear();
populateProductSelect();
renderBrands();
renderProducts();
renderAdvisory();
renderGallery();
checkAdminSession();
fetchPhotosFromServer();
