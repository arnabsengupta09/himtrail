export const HERO_SLIDES = [
  {
    id: 'manali-sunset',
    image:
      'https://images.unsplash.com/photo-1741789290577-0c4404076b25?auto=format&fit=crop&w=1800&q=85',
    label: 'Manali & Solang Valley, Himachal',
    headlineTop: "Let's find your",
    headlineAccent: 'next adventure',
    subtitle:
      'Handcrafted Himachal Pradesh & Uttarakhand journeys for Indian travelers — from pine-scented Manali chalets to sacred Himalayan passes.',
    defaultDestination: 'Manali & Solang Valley',
  },
  {
    id: 'spiti-chandratal',
    image:
      'https://images.unsplash.com/photo-1781875394545-3269d093ef5a?auto=format&fit=crop&w=1800&q=85',
    label: 'Spiti Valley & Chandratal, Himachal',
    headlineTop: 'Cross the high',
    headlineAccent: 'mountain passes',
    subtitle:
      'Small-group 4x4 expeditions, starlit Chandratal camps, and ancient cliffside monasteries guided by local Pahadi captains.',
    defaultDestination: 'Spiti Valley & Chandratal',
  },
  {
    id: 'kedarnath-garhwal',
    image:
      'https://images.unsplash.com/photo-1706436607095-e40d5e47b4bb?auto=format&fit=crop&w=1800&q=85',
    label: 'Rishikesh & Garhwal, Uttarakhand',
    headlineTop: 'Sacred peaks &',
    headlineAccent: 'alpine dawns',
    subtitle:
      'Seamless Char Dham, Chopta treks, and Ganga-side retreats in Uttarakhand with verified mountain drivers and warm hospitality.',
    defaultDestination: 'Kedarnath, Chopta & Tungnath',
  },
];

export const DESTINATIONS = [
  {
    id: 'manali',
    name: 'Manali & Solang Valley',
    state: 'Himachal Pradesh',
    regionTag: 'Himachal',
    tagline: 'Snow-dusted meadows, Atal Tunnel drives & riverside cafés',
    priceFrom: 11499,
    duration: '5N / 6D',
    bestTime: 'Oct – Jun',
    altitude: '2,050 m',
    pickup: 'Delhi / Chandigarh',
    image:
      'https://plus.unsplash.com/premium_photo-1697729690458-2d64ca777c04?auto=format&fit=crop&w=1200&q=80',
    bentoSpan: 'md:col-span-5',
    highlights: [
      'Solang Valley Adventure',
      'Atal Tunnel & Sissu',
      'Old Manali Cafés',
      'Naggar Castle & Waterfall',
    ],
    description:
      'Wake up to cedar forests along the Beas River. Ideal for couples, families, and friend groups looking for snow play, paragliding, and cozy wooden stays.',
  },
  {
    id: 'spiti',
    name: 'Spiti Valley & Chandratal',
    state: 'Himachal Pradesh',
    regionTag: 'Himachal',
    tagline: 'High-altitude desert ridges, Key Monastery & glacial lakes',
    priceFrom: 19999,
    duration: '7N / 8D',
    bestTime: 'May – Oct',
    altitude: '4,270 m',
    pickup: 'Delhi / Shimla / Manali',
    image:
      'https://images.unsplash.com/photo-1781875394545-3269d093ef5a?auto=format&fit=crop&w=1400&q=80',
    bentoSpan: 'md:col-span-7',
    highlights: [
      'Key Monastery & Kibber',
      'Hikkim Highest Post Office',
      'Chandratal Lake Camp',
      'Kunzum La Pass',
    ],
    description:
      'A bucket-list trans-Himalayan circuit through Kinnaur and Spiti with acclimatization-friendly pacing, oxygen-equipped SUVs, and warm homestays.',
  },
  {
    id: 'rishikesh',
    name: 'Rishikesh & Haridwar',
    state: 'Uttarakhand',
    regionTag: 'Uttarakhand',
    tagline: 'Evening Ganga Aarti, Grade-III rafting & forest yoga retreats',
    priceFrom: 7499,
    duration: '3N / 4D',
    bestTime: 'Sep – Jun',
    altitude: '372 m',
    pickup: 'Delhi / Dehradun',
    image:
      'https://images.unsplash.com/photo-1706963336286-029a26cd7810?auto=format&fit=crop&w=1600&q=80',
    bentoSpan: 'md:col-span-12',
    highlights: [
      'Triveni & Parmarth Ganga Aarti',
      '16 km Shivpuri Rafting',
      'Beatles Ashram & Cafés',
      'Neer Garh Waterfall',
    ],
    description:
      'Where spirituality meets adrenaline at the foothills of the Garhwal Himalayas — perfect for weekend getaways, family pilgrimages, and corporate retreats.',
  },
  {
    id: 'nainital',
    name: 'Nainital, Bhimtal & Corbett',
    state: 'Uttarakhand',
    regionTag: 'Uttarakhand',
    tagline: 'Emerald Kumaon lakes, heritage walks & Jim Corbett safaris',
    priceFrom: 12999,
    duration: '4N / 5D',
    bestTime: 'Year-round',
    altitude: '2,084 m',
    pickup: 'Delhi / Kathgodam',
    image:
      'https://images.unsplash.com/photo-1730270191717-c1a5d0d63aed?auto=format&fit=crop&w=1200&q=80',
    bentoSpan: 'md:col-span-6',
    highlights: [
      'Naini Lake Boat Ride',
      'Snow View Ropeway',
      'Sattal & Naukuchiatal',
      'Corbett Jeep Safari',
    ],
    description:
      'Blend tranquil Kumaon lakefront evenings with an early-morning open-jeep safari through Dhikala and Bijrani zones of Jim Corbett.',
  },
  {
    id: 'shimla',
    name: 'Shimla, Kufri & Narkanda',
    state: 'Himachal Pradesh',
    regionTag: 'Himachal',
    tagline: 'Heritage toy-train rides, apple orchards & Hatu Peak panoramas',
    priceFrom: 9999,
    duration: '4N / 5D',
    bestTime: 'Year-round',
    altitude: '2,276 m',
    pickup: 'Delhi / Chandigarh / Kalka',
    image:
      'https://images.unsplash.com/photo-1741789289144-dabcb5d7cc33?auto=format&fit=crop&w=1200&q=80',
    bentoSpan: 'md:col-span-6',
    highlights: [
      'Kalka–Shimla Toy Train',
      'Mall Road & Jakhoo',
      'Kufri & Mashobra Pine Walk',
      'Narkanda Hatu Peak',
    ],
    description:
      'Classic Himachal charm with slow mornings on cedar ridges, curated heritage walks, and orchard stays away from tourist crowds.',
  },
  {
    id: 'kedarnath',
    name: 'Kedarnath, Chopta & Tungnath',
    state: 'Uttarakhand',
    regionTag: 'Uttarakhand',
    tagline: 'Sacred Jyotirlinga darshan & lush Chopta alpine meadows',
    priceFrom: 15499,
    duration: '5N / 6D',
    bestTime: 'May – Jun, Sep – Nov',
    altitude: '3,583 m',
    pickup: 'Delhi / Haridwar / Rishikesh',
    image:
      'https://plus.unsplash.com/premium_photo-1692386759833-3acf660742ad?auto=format&fit=crop&w=1200&q=80',
    bentoSpan: 'md:col-span-6',
    highlights: [
      'Kedarnath Temple Darshan',
      'Deoriatal Reflection Lake',
      'Tungnath Highest Shiva Temple',
      'Chandrashila Sunrise',
    ],
    description:
      'Thoughtfully paced Garhwal spiritual & trekking journey with priority registration support, heated stays, and experienced mountain escorts.',
  },
  {
    id: 'kasol',
    name: 'Kasol, Tosh & Kheerganga',
    state: 'Himachal Pradesh',
    regionTag: 'Himachal',
    tagline: 'Parvati Valley pine trails, hot springs & riverside bonfires',
    priceFrom: 8499,
    duration: '4N / 5D',
    bestTime: 'Mar – Nov',
    altitude: '1,585 m',
    pickup: 'Delhi / Chandigarh',
    image:
      'https://images.unsplash.com/photo-1741789290577-0c4404076b25?auto=format&fit=crop&w=1200&q=80',
    bentoSpan: 'md:col-span-6',
    highlights: [
      'Chalal & Tosh Village Walk',
      'Kheerganga Hot Springs Trek',
      'Manikaran Sahib Gurudwara',
      'Riverside Camping',
    ],
    description:
      'The ultimate Parvati Valley escape for young travelers, solo explorers, and college groups seeking pine trails and mountain cafés.',
  },
  {
    id: 'dharamshala',
    name: 'Dharamshala, McLeodGanj & Triund',
    state: 'Himachal Pradesh',
    regionTag: 'Himachal',
    tagline: 'Tibetan monasteries, Dhauladhar sunsets & Bir Billing',
    priceFrom: 10499,
    duration: '4N / 5D',
    bestTime: 'Mar – Jun, Sep – Dec',
    altitude: '2,082 m',
    pickup: 'Delhi / Pathankot / Kangra',
    image:
      'https://images.unsplash.com/photo-1706436607095-e40d5e47b4bb?auto=format&fit=crop&w=1200&q=80',
    bentoSpan: 'md:col-span-4',
    highlights: [
      'Dalai Lama Temple',
      'Triund Ridge Day Hike',
      'Bhagsunag & Naddi Sunset',
      'Optional Bir Paragliding',
    ],
    description:
      'Immerse in Kangra valley culture, Tibetan monasteries, tea gardens in Palampur, and breathtaking Dhauladhar vistas.',
  },
  {
    id: 'mussoorie',
    name: 'Mussoorie, Landour & Dhanaulti',
    state: 'Uttarakhand',
    regionTag: 'Uttarakhand',
    tagline: 'Mist-wrapped cedar lanes, bakehouses & Doon valley lights',
    priceFrom: 10999,
    duration: '3N / 4D',
    bestTime: 'Year-round',
    altitude: '2,005 m',
    pickup: 'Delhi / Dehradun',
    image:
      'https://images.unsplash.com/photo-1683596449112-ed107371dfaf?auto=format&fit=crop&w=1200&q=80',
    bentoSpan: 'md:col-span-4',
    highlights: [
      'Landour Char Dukan Walk',
      'George Everest Peak',
      'Dhanaulti Eco Park',
      'Kempty & Cloud End',
    ],
    description:
      'A serene long-weekend hill escape from Delhi NCR with colonial-era lanes, artisanal cafés, and quiet forest ridges.',
  },
  {
    id: 'auli',
    name: 'Auli & Valley of Flowers',
    state: 'Uttarakhand',
    regionTag: 'Uttarakhand',
    tagline: 'Nanda Devi amphitheatre, ski slopes & alpine wildflower valleys',
    priceFrom: 17999,
    duration: '6N / 7D',
    bestTime: 'Jul – Sep / Dec – Mar',
    altitude: '2,800 m',
    pickup: 'Delhi / Haridwar / Dehradun',
    image:
      'https://images.unsplash.com/photo-1730270191717-c1a5d0d63aed?auto=format&fit=crop&w=1200&q=80',
    bentoSpan: 'md:col-span-4',
    highlights: [
      'Auli Cable Car Ride',
      'Gorson Bugyal Meadow',
      'Hemkund Sahib / VoF Trail',
      'Joshimath Stays',
    ],
    description:
      'Witness 360-degree views of Nanda Devi and Hathi Parvat — snow slopes in winter and UNESCO alpine blooms in monsoon.',
  },
];

export const PACKAGES = [
  {
    id: 'pkg-manali-couples',
    title: 'Manali, Solang & Atal Tunnel Escape',
    destinationId: 'manali',
    destinationLabel: 'Manali & Solang Valley',
    state: 'Himachal Pradesh',
    category: 'Honeymoon',
    duration: '5N / 6D',
    nights: 5,
    pricePerPerson: 11499,
    originalPrice: 14500,
    rating: 4.9,
    reviewsCount: 318,
    badge: 'Bestseller',
    pickupCities: ['Delhi (Volvo / Cab)', 'Chandigarh', 'Bhuntar Airport'],
    image:
      'https://plus.unsplash.com/premium_photo-1697729690458-2d64ca777c04?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      '3N Boutique Pine Resort',
      'Atal Tunnel & Sissu Tour',
      'Private Cab Sightseeing',
      'MAP Meals Included',
    ],
    summary:
      'Our highest-rated Himachal itinerary blending Old Manali charm, Solang snow activities, and a scenic drive across Atal Tunnel to Lahaul’s Sissu waterfall.',
    itinerary: [
      {
        day: 1,
        title: 'Overnight Volvo / Drive from Delhi or Chandigarh to Manali',
        description:
          'Evening departure from Delhi Majnu Ka Tila / RK Ashram in a luxury semi-sleeper Volvo (or morning private Innova pickup from Chandigarh).',
        meals: 'None (En-route)',
        stay: 'Overnight Journey',
      },
      {
        day: 2,
        title: 'Arrival & Local Manali Heritage Walk',
        description:
          'Check into your riverside pine resort, freshen up, and visit Hadimba Devi Temple, Vashisht Hot Springs, and Old Manali cafés.',
        meals: 'Dinner',
        stay: 'Manali Boutique Resort',
      },
      {
        day: 3,
        title: 'Solang Valley, Atal Tunnel & Sissu Excursion',
        description:
          'Drive past snowy peaks to Solang Valley for optional paragliding/ATV rides, then cross the 9-km Atal Tunnel into Sissu Lake & Waterfall.',
        meals: 'Breakfast & Dinner',
        stay: 'Manali Boutique Resort',
      },
      {
        day: 4,
        title: 'Kullu Valley, Naggar Castle & Jana Waterfall',
        description:
          'Explore medieval Naggar Castle, Nicholas Roerich Art Gallery, optional Beas river rafting in Kullu, and authentic Himachali Siddu lunch.',
        meals: 'Breakfast & Dinner',
        stay: 'Manali Boutique Resort',
      },
      {
        day: 5,
        title: 'Mall Road Leisure & Return Journey',
        description:
          'Morning leisure by the river, local shawl & apple-wine shopping at Mall Road, followed by evening Volvo/cab departure.',
        meals: 'Breakfast',
        stay: 'Overnight Return',
      },
      {
        day: 6,
        title: 'Morning Arrival in Delhi / Chandigarh',
        description: 'Arrive by 8:00 AM with warm Himalayan memories and complimentary trip photos.',
        meals: 'None',
        stay: 'Home',
      },
    ],
    inclusions: [
      'Delhi–Manali–Delhi AC Semi-Sleeper Volvo or Private Cab (as chosen)',
      '3 Nights stay in curated mountain-view rooms',
      'Daily Breakfast & Dinner (Veg / Jain / Non-Veg options)',
      'All local sightseeing by private Dzire / Ertiga / Innova',
      'Green Tax, Himachal Entry Permit & Parking included',
    ],
    exclusions: [
      'Rohtang Pass special permit (seasonal, ₹550–₹1,200)',
      'Adventure activities (Paragliding, Skiing, River Rafting)',
      'Personal expenses, heater charges if not opted, and lunch',
    ],
  },
  {
    id: 'pkg-spiti-expedition',
    title: 'Complete Spiti Valley & Chandratal Circuit',
    destinationId: 'spiti',
    destinationLabel: 'Spiti Valley & Chandratal',
    state: 'Himachal Pradesh',
    category: 'Adventure & Trek',
    duration: '7N / 8D',
    nights: 7,
    pricePerPerson: 19999,
    originalPrice: 24500,
    rating: 4.9,
    reviewsCount: 214,
    badge: 'Expedition',
    pickupCities: ['Delhi', 'Chandigarh', 'Shimla'],
    image:
      'https://images.unsplash.com/photo-1781875394545-3269d093ef5a?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Shimla–Kinnaur–Kaza–Manali Loop',
      'Chandratal Stargazing Camp',
      'Oxygen Cylinder & Captain',
      'Key, Tabo & Langza',
    ],
    summary:
      'Gradual altitude gain via Kinnaur ensures safe acclimatization before exploring Kaza, Key Monastery, Hikkim, Komic, and camping under Milky Way skies at Chandratal.',
    itinerary: [
      {
        day: 1,
        title: 'Chandigarh / Delhi to Shimla / Narkanda',
        description: 'Drive up into cedar-draped hills and settle in with an expedition briefing.',
        meals: 'Dinner',
        stay: 'Narkanda Pine Stay',
      },
      {
        day: 2,
        title: 'Narkanda to Sangla / Chitkul (Last Indian Village)',
        description: 'Follow the Sutlej & Baspa rivers to picturesque Chitkul on the Indo-Tibetan border.',
        meals: 'Breakfast & Dinner',
        stay: 'Sangla / Chitkul Cottage',
      },
      {
        day: 3,
        title: 'Sangla to Kalpa & Tabo via Nako Lake',
        description: 'Witness Kinnaur Kailash views, cross Khab Sangam, and enter Spiti Valley.',
        meals: 'Breakfast & Dinner',
        stay: 'Tabo Homestay',
      },
      {
        day: 4,
        title: 'Dhankar Monastery & Pin Valley to Kaza',
        description: 'Visit 1,000-year-old Dhankar cliff monastery and Mudh village in Pin Valley.',
        meals: 'Breakfast & Dinner',
        stay: 'Kaza Boutique Hotel',
      },
      {
        day: 5,
        title: 'Key Monastery, Kibber, Chicham Bridge & Hikkim',
        description: 'Mail postcards from Hikkim (14,567 ft), spot fossils at Langza, and visit Komic.',
        meals: 'Breakfast & Dinner',
        stay: 'Kaza Boutique Hotel',
      },
      {
        day: 6,
        title: 'Kaza to Chandratal Lake via Kunzum Pass',
        description: 'Cross Kunzum La (4,551 m) and walk beside crescent-shaped Chandratal Lake.',
        meals: 'Breakfast & Dinner',
        stay: 'Chandratal Swiss Tents',
      },
      {
        day: 7,
        title: 'Chandratal to Manali via Atal Tunnel',
        description: 'Morning tea by the glacial valley and scenic drive through Batal & Gramphu to Manali.',
        meals: 'Breakfast & Dinner',
        stay: 'Manali Hotel / Overnight Volvo',
      },
      {
        day: 8,
        title: 'Departure to Chandigarh / Delhi',
        description: 'Smooth return drop with farewell mountain coffee.',
        meals: 'Breakfast',
        stay: 'Home',
      },
    ],
    inclusions: [
      'Tempo Traveller / Innova Crysta with experienced mountain driver',
      '7 Nights accommodation in hotels, homestays & Chandratal camps',
      'Breakfast & Dinner on all days + portable oxygen cylinder in vehicle',
      'Inner Line Permits, Wildlife Fees & Experienced Trip Captain',
    ],
    exclusions: [
      'Lunches & café stops',
      'Personal winter gear / trekking poles',
      'Any medical evacuation or weather-delay extra stay',
    ],
  },
  {
    id: 'pkg-kedarnath-chopta',
    title: 'Kedarnath Dham & Chopta Tungnath Yatra',
    destinationId: 'kedarnath',
    destinationLabel: 'Kedarnath, Chopta & Tungnath',
    state: 'Uttarakhand',
    category: 'Spiritual',
    duration: '5N / 6D',
    nights: 5,
    pricePerPerson: 15499,
    originalPrice: 18999,
    rating: 4.8,
    reviewsCount: 276,
    badge: 'Spiritual',
    pickupCities: ['Delhi', 'Haridwar', 'Rishikesh'],
    image:
      'https://plus.unsplash.com/premium_photo-1692386759833-3acf660742ad?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Kedarnath Yatra Registration',
      'Guptkashi & Base Camp Stay',
      'Tungnath & Chandrashila',
      'Devprayag Sangam Stop',
    ],
    summary:
      'A deeply restorative Garhwal yatra combining sacred Kedarnath darshan with the serene alpine meadows of Chopta — known as the Mini Switzerland of India.',
    itinerary: [
      {
        day: 1,
        title: 'Haridwar / Rishikesh to Guptkashi via Devprayag',
        description: 'Witness the sacred confluence of Alaknanda & Bhagirathi rivers at Devprayag.',
        meals: 'Dinner',
        stay: 'Guptkashi Retreat',
      },
      {
        day: 2,
        title: 'Sonprayag to Kedarnath Ji Trek & Evening Aarti',
        description: 'Early shuttle to Gaurikund followed by the 16 km trek (or optional pony/heli) to Kedarnath Dham.',
        meals: 'Breakfast & Dinner',
        stay: 'Kedarnath Base Camp',
      },
      {
        day: 3,
        title: 'Morning Darshan & Return to Guptkashi / Chopta',
        description: 'Attend morning Abhishek puja and descend back to warm comfort at Chopta.',
        meals: 'Breakfast & Dinner',
        stay: 'Chopta Alpine Cottages',
      },
      {
        day: 4,
        title: 'Tungnath Temple & Chandrashila Peak Trek',
        description: '3.5 km paved scenic hike to the highest Shiva temple in the world with Chaukhamba views.',
        meals: 'Breakfast & Dinner',
        stay: 'Chopta Alpine Cottages',
      },
      {
        day: 5,
        title: 'Deoriatal Morning Walk & Drive to Rishikesh',
        description: 'Capture reflections of snow peaks in Deoriatal before heading down to Rishikesh.',
        meals: 'Breakfast & Dinner',
        stay: 'Rishikesh Hotel',
      },
      {
        day: 6,
        title: 'Rishikesh / Haridwar / Delhi Drop',
        description: 'Optional morning Ganga dip and drop at station or airport.',
        meals: 'Breakfast',
        stay: 'Home',
      },
    ],
    inclusions: [
      'Private AC Tempo / Innova from Haridwar / Delhi',
      'Mandatory Char Dham Yatra Biometric Registration Assistance',
      '5 Nights clean, heated mountain stays + Breakfast & Dinner',
      'Dedicated Yatra Coordinator & First-Aid Kit',
    ],
    exclusions: [
      'Helicopter tickets / Pony / Palki / Doli charges (assisted on actuals)',
      'VIP Puja Slips at Kedarnath Temple',
      'Lunches & personal snacks',
    ],
  },
  {
    id: 'pkg-nainital-corbett',
    title: 'Nainital Lakes & Jim Corbett Wildlife Tour',
    destinationId: 'nainital',
    destinationLabel: 'Nainital, Bhimtal & Corbett',
    state: 'Uttarakhand',
    category: 'Family',
    duration: '4N / 5D',
    nights: 4,
    pricePerPerson: 12999,
    originalPrice: 15800,
    rating: 4.8,
    reviewsCount: 192,
    badge: 'Family Favorite',
    pickupCities: ['Delhi', 'Kathgodam Railway Station', 'Pantnagar'],
    image:
      'https://images.unsplash.com/photo-1730270191717-c1a5d0d63aed?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      '2N Nainital + 2N Corbett Resort',
      'Morning Jeep Safari Included',
      'Bhimtal & Sattal Lakes',
      'Senior & Kid Friendly',
    ],
    summary:
      'Designed specifically for Indian families and multi-generational trips — effortless drives, lakeside resorts, and an exciting tiger-zone jeep safari.',
    itinerary: [
      {
        day: 1,
        title: 'Delhi / Kathgodam to Nainital',
        description: 'Arrive in Nainital, enjoy an evening stroll on Mall Road and Naini Lake boating.',
        meals: 'Dinner',
        stay: 'Nainital Lakeview Resort',
      },
      {
        day: 2,
        title: 'Snow View Point, Kainchi Dham & Lake Tour',
        description: 'Visit Neem Karoli Baba Ashram (Kainchi Dham), Bhimtal, Naukuchiatal & Eco Cave Garden.',
        meals: 'Breakfast & Dinner',
        stay: 'Nainital Lakeview Resort',
      },
      {
        day: 3,
        title: 'Nainital to Jim Corbett National Park',
        description: 'Drive via Corbett Falls & Garjiya Devi Temple; evening bonfire and folk music at jungle resort.',
        meals: 'Breakfast & Dinner',
        stay: 'Corbett Jungle Resort',
      },
      {
        day: 4,
        title: 'Early Morning Open Gypsy Safari & Pool Leisure',
        description: '3.5-hour permitted Jeep Safari in Jhirna / Bijrani / Garjiya zone with naturalist guide.',
        meals: 'Breakfast, Lunch & Dinner',
        stay: 'Corbett Jungle Resort',
      },
      {
        day: 5,
        title: 'Return to Delhi / Kathgodam',
        description: 'Leisurely breakfast and smooth highway drive back.',
        meals: 'Breakfast',
        stay: 'Home',
      },
    ],
    inclusions: [
      'Private AC Cab from Delhi/Kathgodam for entire trip',
      '4 Nights stay in 4-star hill & jungle resorts',
      '1 Morning Open Gypsy Safari with forest permit & guide',
      'Daily Breakfast & Dinner (Pure Veg / Jain kitchen available)',
    ],
    exclusions: [
      'Boating & Ropeway tickets in Nainital',
      'Extra safari zones or Dhikala canter booking',
      'Personal expenses',
    ],
  },
  {
    id: 'pkg-rishikesh-weekend',
    title: 'Rishikesh Ganga Retreat & Rafting Escape',
    destinationId: 'rishikesh',
    destinationLabel: 'Rishikesh & Haridwar',
    state: 'Uttarakhand',
    category: 'Weekend',
    duration: '3N / 4D',
    nights: 3,
    pricePerPerson: 7499,
    originalPrice: 9500,
    rating: 4.9,
    reviewsCount: 410,
    badge: 'Weekend Hit',
    pickupCities: ['Delhi', 'Dehradun Airport', 'Haridwar'],
    image:
      'https://images.unsplash.com/photo-1683596449112-ed107371dfaf?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      '16 km Shivpuri River Rafting',
      'Luxury AC Riverside Cottages',
      'Triveni Ghat Ganga Aarti',
      'Sunrise Yoga & Sound Bath',
    ],
    summary:
      'Recharge in 72 hours with emerald river rapids, bohemian Tapovan cafés, sunrise yoga, and soul-stirring evening Ganga Aarti.',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Rishikesh & Parmarth Niketan Aarti',
        description: 'Check into luxury riverfront cottages near Shivpuri/Tapovan; attend evening Ganga Aarti.',
        meals: 'Dinner',
        stay: 'Rishikesh River Resort',
      },
      {
        day: 2,
        title: '16 km White-Water Rafting & Cliff Jumping',
        description: 'Certified guides lead you through Roller Coaster & Golf Course rapids ending near Lakshman Jhula.',
        meals: 'Breakfast, Lunch & Dinner',
        stay: 'Rishikesh River Resort',
      },
      {
        day: 3,
        title: 'Sunrise Yoga, Beatles Ashram & Neer Waterfall',
        description: 'Morning breathwork session, Beatles Ashram art trail, and sunset café hopping.',
        meals: 'Breakfast & Dinner',
        stay: 'Rishikesh River Resort',
      },
      {
        day: 4,
        title: 'Haridwar Darshan & Return Drive',
        description: 'Quick visit to Har Ki Pauri before returning to Delhi / Dehradun.',
        meals: 'Breakfast',
        stay: 'Home',
      },
    ],
    inclusions: [
      '3 Nights riverside luxury cottage stay with pool access',
      '16 km Ganga Rafting with certified safety kayaker & gear',
      'All transfers from Delhi / Dehradun / Haridwar',
      'Morning Yoga session + Bonfire acoustic evening',
    ],
    exclusions: [
      'Bungee Jumping / Giant Swing at Mohan Chatti (optional add-on)',
      'Café meals & personal shopping',
    ],
  },
  {
    id: 'pkg-shimla-manali-grand',
    title: 'Grand Himachal: Shimla, Kufri & Manali',
    destinationId: 'shimla',
    destinationLabel: 'Shimla & Manali',
    state: 'Himachal Pradesh',
    category: 'Family',
    duration: '6N / 7D',
    nights: 6,
    pricePerPerson: 16499,
    originalPrice: 19900,
    rating: 4.8,
    reviewsCount: 289,
    badge: 'Top Rated',
    pickupCities: ['Delhi', 'Chandigarh', 'Kalka'],
    image:
      'https://images.unsplash.com/photo-1741789289144-dabcb5d7cc33?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      '2N Shimla + 3N Manali + 1N Kullu',
      'Private Innova / Ertiga',
      'Scenic Pandoh & Sundernagar',
      'All Meals & Permits',
    ],
    summary:
      'The complete classic Himachal Pradesh road trip covering two iconic hill stations with relaxed drives, toy-train option, and snow viewpoints.',
    itinerary: [
      {
        day: 1,
        title: 'Chandigarh / Delhi to Shimla',
        description: 'Ascend through pine-covered Shivalik hills to Shimla; evening Mall Road & Ridge stroll.',
        meals: 'Dinner',
        stay: 'Shimla Heritage Hotel',
      },
      {
        day: 2,
        title: 'Kufri, Green Valley & Mashobra Pine Walk',
        description: 'Explore Kufri Himalayan Nature Park, Jakhoo Ropeway, and quiet Mashobra cedar trails.',
        meals: 'Breakfast & Dinner',
        stay: 'Shimla Heritage Hotel',
      },
      {
        day: 3,
        title: 'Shimla to Manali via Kullu Valley',
        description: 'Scenic Beas river drive passing Sundernagar Lake, Pandoh Dam, and Kullu Shawl factories.',
        meals: 'Breakfast & Dinner',
        stay: 'Manali Pine Resort',
      },
      {
        day: 4,
        title: 'Solang Valley & Atal Tunnel Snow Day',
        description: 'Full day at Solang slopes and Sissu village across Atal Tunnel.',
        meals: 'Breakfast & Dinner',
        stay: 'Manali Pine Resort',
      },
      {
        day: 5,
        title: 'Hadimba Temple, Naggar & Old Manali',
        description: 'Discover heritage wooden temples and riverside cafés.',
        meals: 'Breakfast & Dinner',
        stay: 'Manali Pine Resort',
      },
      {
        day: 6,
        title: 'Manali to Chandigarh',
        description: 'Leisurely drive down to Chandigarh; optional Rock Garden / Sukhna Lake evening.',
        meals: 'Breakfast & Dinner',
        stay: 'Chandigarh Hotel',
      },
      {
        day: 7,
        title: 'Drop at Chandigarh / Delhi',
        description: 'Check out after breakfast for flight or train return.',
        meals: 'Breakfast',
        stay: 'Home',
      },
    ],
    inclusions: [
      'Private AC Cab throughout from Chandigarh / Delhi',
      '6 Nights handpicked 3-star / 4-star stays',
      'Daily Breakfast & Dinner + All Toll, Parking & State Taxes',
    ],
    exclusions: [
      'Toy train tickets (pre-booked on request)',
      'Rohtang pass extra permit & snow gear rentals',
    ],
  },
];

export const TRANSFER_ROUTES = [
  {
    id: 'tr-volvo-manali',
    route: 'Delhi ↔ Manali / Kasol',
    vehicle: 'Volvo 9600 AC Semi-Sleeper',
    duration: '11–12 hrs overnight',
    price: 1399,
    unit: 'per seat',
    departure: 'Majnu Ka Tila / RK Ashram (8:30 PM)',
  },
  {
    id: 'tr-innova-himachal',
    route: 'Chandigarh ↔ Shimla / Manali / Dharamshala',
    vehicle: 'Private Toyota Innova Crysta (6+1)',
    duration: 'Full-trip dedicated cab',
    price: 4200,
    unit: 'per day',
    departure: 'Airport / Railway Station Pickup',
  },
  {
    id: 'tr-tempo-group',
    route: 'Delhi / Dehradun ↔ Spiti / Kedarnath / Nainital',
    vehicle: '12-Seater Force Urbania / Tempo Traveller',
    duration: 'Multi-day mountain charter',
    price: 6800,
    unit: 'per day',
    departure: 'Doorstep Group Pickup',
  },
];

export const BOUTIQUE_STAYS = [
  {
    id: 'st-manali',
    name: 'Deodar Cedar Chalets',
    location: 'Old Manali, Himachal Pradesh',
    price: 4800,
    rating: 4.9,
    tag: 'Mountain View & Fireplace',
    image:
      'https://images.unsplash.com/photo-1741789290577-0c4404076b25?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'st-nainital',
    name: 'Kumaon Lakehouse Villa',
    location: 'Bhimtal / Nainital, Uttarakhand',
    price: 5900,
    rating: 4.8,
    tag: 'Private Balcony & Bonfire',
    image:
      'https://images.unsplash.com/photo-1730270191717-c1a5d0d63aed?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'st-spiti',
    name: 'Chandratal Stargaze Camps',
    location: 'Spiti Valley, Himachal Pradesh',
    price: 3900,
    rating: 4.9,
    tag: 'Heated Tents & Local Meals',
    image:
      'https://images.unsplash.com/photo-1781875394545-3269d093ef5a?auto=format&fit=crop&w=1000&q=80',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ananya & Rohan Mehta',
    city: 'Mumbai',
    trip: 'Manali & Atal Tunnel (5N/6D)',
    quote:
      'Every transfer from Chandigarh to Old Manali was clockwork. Our driver Negi ji knew the exact quiet sunset spots away from traffic, and the heated chalet felt straight out of a postcard.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Vikramaditya Sharma',
    city: 'Bengaluru',
    trip: 'Spiti Valley & Chandratal (7N/8D)',
    quote:
      'As first-timers above 14,000 ft, their Shimla-first acclimatization route made all the difference. Having a local Pahadi captain and oxygen support gave our whole group total peace of mind.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya & Family (6 Guests)',
    city: 'Pune',
    trip: 'Kedarnath & Chopta Yatra (5N/6D)',
    quote:
      'Booked for my parents and us. They handled Yatra registration, pure Jain meals, and clean warm stays near Guptkashi effortlessly. Zero hidden costs.',
    rating: 5,
  },
];

export const FAQS = [
  {
    q: 'Can we customize pickup cities like Delhi, Chandigarh, or Dehradun?',
    a: 'Yes! Every package can start from Delhi NCR, Chandigarh, Kalka, Dehradun, Haridwar, or Kathgodam. If you are flying in from Mumbai, Bengaluru, Hyderabad, or Ahmedabad, our team synchronizes cab/Volvo pickups with your flight or Shatabdi arrival.',
  },
  {
    q: 'How do trip inquiries & confirmations work?',
    a: 'You can send an inquiry for any package or custom itinerary with zero upfront payment. Once our Himachal & Uttarakhand specialists confirm availability and finalize your plan, you can pay securely via UPI, NetBanking, or Card with a GST invoice.',
  },
  {
    q: 'Are Pure Veg, Jain, and senior-citizen friendly arrangements available?',
    a: 'Absolutely. Most of our partner properties in Shimla, Manali, Nainital, and Garhwal offer dedicated vegetarian and Jain meal prep on request, plus ground-floor rooms and relaxed driving schedules for seniors.',
  },
  {
    q: 'What happens if mountain weather causes road closures?',
    a: 'Our Manali & Dehradun ground operations desk monitors BRO/IMD advisories 24/7. We reroute seamlessly to safe alternate valleys or adjust hotel nights at partner rates without surprise markups.',
  },
];

export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
