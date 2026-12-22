import { Property, ProjectDevelopment, CityLocation, Testimonial } from '@/types/real-estate';

export const SAMPLE_PROPERTIES: Property[] = [
  // --- SIGNATURE AURA FEATURED DEVELOPMENTS ---
  {
    id: 'prop-res-9',
    slug: 'signature-aura-baner-2bhk',
    title: 'Signature Aura 2 BHK - Baner, Pune',
    tagline: 'Contemporary 2 BHK homes starting at ₹ 45 Lakh in Pune’s prime tech corridor',
    price: 4500000,
    priceDisplay: '₹ 45 Lakh',
    pricePerSqFt: 6000,
    listingType: 'buy',
    category: 'residential',
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    balconies: 2,
    carpetAreaSqFt: 750,
    superAreaSqFt: 980,
    furnishing: 'Semi-Furnished',
    floor: 4,
    totalFloors: 12,
    parking: '1 Covered Stilt Parking',
    propertyAge: 'Under Construction',
    ownership: 'Freehold',
    availability: 'Possession Q4 2026',
    isFeatured: true,
    isPublished: true,
    isReraApproved: true,
    reraNumber: 'P52100049218',
    location: {
      city: 'Pune',
      locality: 'Baner-Sus',
      address: 'Near Nanaware Bridge, Baner-Sus Road, Pune',
      landmark: 'Near Baner High Street & Balewadi Stadium',
      pincode: '411021',
      lat: 18.5590,
      lng: 73.7868,
      mapEmbedUrl: 'https://maps.google.com/?q=Baner+Pune',
    },
    amenities: [
      'Clubhouse with Indoor Games',
      'Modern Swimming Pool & Kids Splash Zone',
      'High-Speed Automated Elevators',
      '24/7 Security & CCTV Surveillance',
      'Vastu-Compliant East-West Layouts',
      'Landscaped Podium Garden & Jogging Track',
      '100% DG Backup for Common Areas'
    ],
    images: [
      {
        url: '/assets/aistudio/Signature_Aura_2_BHK_-_Baner__Pune_d041bb75.jpeg',
        caption: 'Signature Aura 2 BHK - Baner, Pune Main Elevation'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.21_PM__1__571c2df7.jpeg',
        caption: 'Signature Aura 2 BHK - Completed Balcony & Tower Facade'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.16_PM__1__77065eb5.jpeg',
        caption: 'Signature Aura 2 BHK - On-Site RCC Superstructure Progress'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.17_PM_1f9bd26e.jpeg',
        caption: 'Signature Aura 2 BHK - Active Tower & Crane Site View'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.18_PM_d533eed5.jpeg',
        caption: 'Signature Aura 2 BHK - Construction Staging & Work Area'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.18_PM__1__4bee11d2.jpeg',
        caption: 'Signature Aura 2 BHK - Site Structure & Equipment Progress'
      }
    ],
    description: 'Signature Aura Baner presents carefully engineered 2 BHK homes starting at ₹ 45 Lakh (project range ₹ 40 Lakh – ₹ 75 Lakh). Situated in the high-demand Baner-Sus corridor of Pune, just moments from Nanaware Bridge and Hinjawadi IT Park. Designed with earthquake-resistant RCC frame structure, teak wood accent aesthetics, cross-ventilation balconies, and complete MahaRERA certifications.',
    highlightFeatures: [
      'Unbeatable ₹ 45 Lakh starting price in high-appreciation Baner',
      'Active on-site construction with scheduled Q4 2026 possession',
      'Quick 15-minute commute to Hinjawadi Rajiv Gandhi Infotech Park',
      'Zero brokerage for direct advisory buyers with approved home loans'
    ],
    nearbyFacilities: [
      { name: 'Baner High Street', distance: '1.2 km', type: 'mall' },
      { name: 'Nanaware Bridge', distance: '300 m', type: 'metro' },
      { name: 'Jupiter Hospital Pune', distance: '3.5 km', type: 'hospital' },
      { name: 'The Orchid School', distance: '2.1 km', type: 'school' }
    ],
    agent: {
      name: 'Rakesh Desale Patil',
      title: 'Partner & Director - Pune Corridors',
      phone: '+91 88056 21111',
      email: 'auradevelopersindia@gmail.com',
      photo: '/assets/aistudio/Rakesh_Desale_Patil_544a95af.png',
      experienceYears: 18,
      rating: 4.96
    },
    createdAt: '2026-03-01T10:00:00Z'
  },
  {
    id: 'prop-res-10',
    slug: 'aura-sky-panvel-mumbai',
    title: 'Aura Sky High-Rise 2 BHK - Panvel, Mumbai',
    tagline: 'High-rise tower residences in New Panvel near Atal Setu & Navi Mumbai Airport starting at ₹ 85 Lakh',
    price: 8500000,
    priceDisplay: '₹ 85 Lakh',
    pricePerSqFt: 11970,
    listingType: 'buy',
    category: 'residential',
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    balconies: 2,
    carpetAreaSqFt: 710,
    superAreaSqFt: 960,
    furnishing: 'Semi-Furnished',
    floor: 18,
    totalFloors: 32,
    parking: '1 Covered Podium Parking',
    propertyAge: 'Under Construction',
    ownership: 'Freehold',
    availability: 'Possession Q2 2027',
    isFeatured: true,
    isPublished: true,
    isReraApproved: true,
    reraNumber: 'P52000052341',
    location: {
      city: 'Panvel, Mumbai',
      locality: 'New Panvel',
      address: 'Aura Sky Promenade, Sector 19, New Panvel, Navi Mumbai',
      landmark: '10 Mins from Navi Mumbai International Airport & Atal Setu Approach',
      pincode: '410206',
      lat: 18.9894,
      lng: 73.1175,
      mapEmbedUrl: 'https://maps.google.com/?q=New+Panvel+Navi+Mumbai',
    },
    amenities: [
      'Double Height Air-Conditioned Designer Lobby',
      'Rooftop Sky Lounge & Observatory Deck',
      'Indoor Heated Pool with Skylight Canopy',
      'Multi-Tier Podium Parking',
      'State-of-the-art Gymnasium & Steam Spa',
      'High-Speed OTIS Destination Elevators',
      '24/7 Security with Biometric Access'
    ],
    images: [
      {
        url: '/assets/aistudio/Aura_Sky_High-Rise_2_BHK_-_Panvel_e1ee7e01.jpeg',
        caption: 'Aura Sky High-Rise 2 BHK - Panvel Tower Elevation'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.15_PM__2__78fd81ee.jpeg',
        caption: 'Aura Sky High-Rise 2 BHK - Exterior Podium & Facade View'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.13_PM_bccc2b12.jpeg',
        caption: 'Aura Sky High-Rise 2 BHK - Grand Entrance Lobby & Lift Bank'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.14_PM__2__83176a8d.jpeg',
        caption: 'Aura Sky High-Rise 2 BHK - Designer Marble Lobby & Sculpture'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.07_PM_e830d7e7.jpeg',
        caption: 'Aura Sky High-Rise 2 BHK - Lobby Feature Wall & Art Display'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.06_PM_2d5e0f46.jpeg',
        caption: 'Aura Sky High-Rise 2 BHK - Backlit Mosaic Mural & Lift Foyer'
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.06_PM__2__e2a5c9a4.jpeg',
        caption: 'Aura Sky High-Rise 2 BHK - Floor Corridor with Marble Finish'
      }
    ],
    description: 'Aura Sky redefines modern high-rise living in New Panvel, Mumbai starting at ₹ 85 Lakh. Soaring 32 storeys with geometric architectural profiles, open horizon balconies, and 25+ lifestyle amenities. Strategically positioned near the Navi Mumbai International Airport, Atal Setu (MTHL), and the Mumbai-Pune Expressway.',
    highlightFeatures: [
      'Prime New Panvel high-rise pricing starting at ₹ 85 Lakh',
      '10-minute access to Navi Mumbai International Airport & Atal Setu corridor',
      'Flexible construction-linked payment plan (CLP) with leading banks',
      'Full MahaRERA compliance with scheduled handover in Q2 2027'
    ],
    nearbyFacilities: [
      { name: 'Panvel Railway Terminus', distance: '2.4 km', type: 'metro' },
      { name: 'Orion Mall Panvel', distance: '1.9 km', type: 'mall' },
      { name: 'MGM Hospital New Panvel', distance: '2.8 km', type: 'hospital' },
      { name: 'Navi Mumbai International Airport', distance: '6.5 km', type: 'airport' }
    ],
    agent: {
      name: 'Uma Bhandwalkar',
      title: 'Partner & Director - Panvel & Mumbai Corridor Desk',
      phone: '+91 88056 21111',
      email: 'auradevelopersindia@gmail.com',
      photo: '/assets/aistudio/Uma_Bhandwalkar_abfb2459.png',
      experienceYears: 16,
      rating: 4.94
    },
    createdAt: '2026-03-02T10:00:00Z'
  },

  // --- CURATED PUNE, NASHIK & PANVEL (MUMBAI) RESIDENCES ---
  {
    id: 'prop-panvel-2',
    slug: 'aura-courtyard-2bhk-panvel-mumbai',
    title: 'Millennium Courtyard 2 BHK - Panvel, Mumbai',
    tagline: 'Ready-to-move 2 BHK gated residences along the Panvel Expressway Corridor',
    price: 5800000,
    priceDisplay: '₹ 58 Lakh',
    pricePerSqFt: 8529,
    listingType: 'buy',
    category: 'residential',
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    balconies: 2,
    carpetAreaSqFt: 680,
    superAreaSqFt: 920,
    furnishing: 'Semi-Furnished',
    floor: 9,
    totalFloors: 20,
    parking: '1 Covered Stilt Parking',
    propertyAge: 'Ready to Move',
    ownership: 'Freehold',
    availability: 'Ready to Move',
    isFeatured: true,
    isPublished: true,
    isReraApproved: true,
    reraNumber: 'P52000048712',
    location: {
      city: 'Panvel, Mumbai',
      locality: 'Panvel Expressway Corridor',
      address: 'Millennium Courtyard, Old Mumbai-Pune Highway Junction, Panvel, Navi Mumbai',
      landmark: '5 Mins from Mumbai-Pune Expressway Entry & Panvel Station',
      pincode: '410206',
      lat: 18.9942,
      lng: 73.1241,
      mapEmbedUrl: 'https://maps.google.com/?q=Panvel+Expressway+Navi+Mumbai',
    },
    amenities: [
      'Ready Clubhouse & Indoor Gymnasium',
      'Landscaped Courtyard Garden & Kids Play Area',
      '24/7 Gated Security & Intercom Network',
      'High-Speed Passenger & Service Elevators',
      'Rainwater Harvesting & Solar Common Lighting',
      'Covered Stilt Parking Bays'
    ],
    images: [
      {
        url: '/assets/aistudio/Millennium_Courtyard__53911d87.png',
        caption: 'Millennium Courtyard 2 BHK - Main Tower Elevation'
      },
      {
        url: '/assets/aistudio/Pasted_image_f9fbb853.png',
        caption: 'Millennium Courtyard 2 BHK - Zen Courtyard & Illuminated Seating'
      },
      {
        url: '/assets/aistudio/Pasted_image__5__6e1cd6d6.png',
        caption: 'Millennium Courtyard 2 BHK - Tower Facade & Green Surroundings'
      },
      {
        url: '/assets/aistudio/Pasted_image__6__067214d6.png',
        caption: 'Millennium Courtyard 2 BHK - Exterior Side Elevation View'
      },
      {
        url: '/assets/aistudio/Pasted_image__4__2b293120.png',
        caption: 'Millennium Courtyard 2 BHK - RCC Superstructure & Scaffolding Stage'
      },
      {
        url: '/assets/aistudio/Pasted_image__3__58872d05.png',
        caption: 'Millennium Courtyard 2 BHK - Concealed Electrical Conduit Quality Check'
      },
      {
        url: '/assets/aistudio/Pasted_image__2__2202bf4d.png',
        caption: 'Millennium Courtyard 2 BHK - Ceiling & Wall MEP Wiring Inspection'
      }
    ],
    description: 'Millennium Courtyard delivers ready-to-move 2 BHK apartments in Panvel, Mumbai at ₹ 58 Lakh with Occupancy Certificate (OC) received and zero GST. Ideal for Mumbai commuters and long-term investors capitalizing on Navi Mumbai International Airport and Atal Setu infrastructure.',
    highlightFeatures: [
      'OC Received Ready-to-Move homes — 0% GST benefit',
      'Direct access to Mumbai-Pune Expressway & Atal Setu (MTHL)',
      'Strong rental yield corridor near Panvel Terminus & Airport Zone',
      'Clear CIDCO-tripartite & MahaRERA verified documentation'
    ],
    nearbyFacilities: [
      { name: 'Panvel Junction Railway Station', distance: '2.1 km', type: 'metro' },
      { name: 'Mumbai-Pune Expressway Toll Gate', distance: '1.5 km', type: 'airport' },
      { name: 'Lifeline Hospital Panvel', distance: '2.0 km', type: 'hospital' },
      { name: 'DAV Public School New Panvel', distance: '2.6 km', type: 'school' }
    ],
    agent: {
      name: 'Akshay Bhote',
      title: 'Partner & Director - Legal & Panvel Advisory',
      phone: '+91 88056 21111',
      email: 'auradevelopersindia@gmail.com',
      photo: '/assets/aistudio/Akshay_Bhote_6f7abe9a.png',
      experienceYears: 14,
      rating: 4.95
    },
    createdAt: '2026-03-05T10:00:00Z'
  },
  {
    id: 'prop-nashik-1',
    slug: 'aura-greens-3bhk-gangapur-road-nashik',
    title: 'Aura Greens 3 BHK - Gangapur Road, Nashik',
    tagline: 'Spacious Vastu-compliant 3 BHK homes in Nashik’s premier green neighbourhood',
    price: 5200000,
    priceDisplay: '₹ 52 Lakh',
    pricePerSqFt: 4642,
    listingType: 'buy',
    category: 'residential',
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    carpetAreaSqFt: 1120,
    superAreaSqFt: 1450,
    furnishing: 'Semi-Furnished',
    floor: 5,
    totalFloors: 11,
    parking: '1 Covered Stilt Parking',
    propertyAge: 'Ready to Move',
    ownership: 'Freehold',
    availability: 'Ready to Move',
    isFeatured: true,
    isPublished: true,
    isReraApproved: true,
    reraNumber: 'P51600046890',
    location: {
      city: 'Nashik',
      locality: 'Gangapur Road',
      address: 'Aura Greens Enclave, Off Gangapur Road, Near Jehan Circle, Nashik',
      landmark: '5 Mins from College Road & Sula Vineyards Corridor',
      pincode: '422013',
      lat: 20.0112,
      lng: 73.7524,
      mapEmbedUrl: 'https://maps.google.com/?q=Gangapur+Road+Nashik',
    },
    amenities: [
      'Low-Density Gated Community with Landscaped Lawns',
      'Clubhouse with Multipurpose Hall & Gym',
      'Dedicated Senior Citizen Sit-Out & Walking Path',
      '24/7 CCTV Security & Automated Boom Barrier',
      'Solar Water Heater & 100% Common Power Backup',
      'Covered Parking with EV Point Provision'
    ],
    images: [
      {
        url: '/assets/aistudio/Aura_Greens_3_BHK_-_Gangapur_Road__Nashik_7af8f320.png',
        caption: 'Aura Greens 3 BHK - Main Evening Elevation & Lawn'
      },
      {
        url: '/assets/aistudio/Pasted_image__5__86a62ce2.png',
        caption: 'Aura Greens 3 BHK - Twilight Facade, Lawn & Pool Deck'
      },
      {
        url: '/assets/aistudio/Pasted_image__4__9f6a5a86.png',
        caption: 'Aura Greens 3 BHK - Timber-Clad Facade & Open Living View'
      },
      {
        url: '/assets/aistudio/Pasted_image__3__397af533.png',
        caption: 'Aura Greens 3 BHK - Covered Patio & Garden Courtyard'
      },
      {
        url: '/assets/aistudio/Pasted_image__2__526c71a4.png',
        caption: 'Aura Greens 3 BHK - Sunlit Courtyard & Outdoor Dining Deck'
      },
      {
        url: '/assets/aistudio/Pasted_image_2a44d702.png',
        caption: 'Aura Greens 3 BHK - Outdoor Lounge, Fire-Pit & Bar Area'
      },
      {
        url: '/assets/aistudio/Pasted_image__6__1f5b9068.png',
        caption: 'Aura Greens 3 BHK - Exterior Plastering & Site Finishing Stage'
      }
    ],
    description: 'Situated on Nashik’s most prestigious Gangapur Road residential belt, Aura Greens presents expansive 1,120 sq.ft. carpet 3 BHK homes at ₹ 52 Lakh. Enjoy calm green surroundings, pleasant year-round climate, ready possession with zero GST, and effortless connectivity to College Road, Indira Nagar, and the Samruddhi Expressway.',
    highlightFeatures: [
      'Generous 1,120 sq.ft. carpet 3 BHK ready home at ₹ 52 Lakh',
      'Prime Gangapur Road address close to top schools & hospitals',
      'Zero GST ready-to-move MahaRERA certified residence',
      'Ideal for Pune/Mumbai families seeking a serene Nashik home or investment'
    ],
    nearbyFacilities: [
      { name: 'City Centre Mall Nashik', distance: '3.4 km', type: 'mall' },
      { name: 'Sahyadri Super Speciality Hospital', distance: '3.1 km', type: 'hospital' },
      { name: 'Fravashi Academy Gangapur Road', distance: '1.6 km', type: 'school' },
      { name: 'Nashik Airport (Ozar) Highway Link', distance: '20 km', type: 'airport' }
    ],
    agent: {
      name: 'Rama Bhote',
      title: 'Partner & Director - Nashik & Family Advisory Desk',
      phone: '+91 88056 21111',
      email: 'auradevelopersindia@gmail.com',
      photo: '/assets/aistudio/Rama_Bhote_553cdb9d.png',
      experienceYears: 15,
      rating: 4.97
    },
    createdAt: '2026-03-06T10:00:00Z'
  }
];

// --- 2 FLAGSHIP PROJECTS ---
export const SAMPLE_PROJECTS: ProjectDevelopment[] = [
  {
    id: 'proj-4',
    slug: 'signature-aura-baner-residences',
    title: 'Signature Aura Baner',
    developer: 'Signature Aura Developers Pvt. Ltd.',
    tagline: 'Contemporary 2 BHK homes starting at ₹ 45 Lakh in Pune’s prime tech corridor',
    city: 'Pune',
    locality: 'Baner-Sus, Pune (Near Nanaware Bridge & Baner High Street)',
    status: 'Under Construction',
    completionDate: 'Q4 2026',
    priceStartingFrom: '₹ 45 Lakh (Range: ₹ 40 Lakh – ₹ 75 Lakh)',
    configurations: '2 BHK Smart & Premium Residences (750 sq.ft. carpet / 980 sq.ft. super)',
    reraNumber: 'P52100049218',
    heroImage: '/assets/aistudio/Signature_Aura_2_BHK_-_Baner__Pune_d041bb75.jpeg',
    galleryImages: [
      '/assets/aistudio/Signature_Aura_2_BHK_-_Baner__Pune_d041bb75.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.21_PM__1__571c2df7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.16_PM__1__77065eb5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.17_PM_1f9bd26e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.18_PM_d533eed5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.18_PM__1__4bee11d2.jpeg'
    ],
    constructionVideos: [],
    constructionGallery: [
      {
        id: 'baner-img-1',
        title: 'Signature Aura 2 BHK - Main Tower Elevation',
        category: 'elevation',
        stage: 'Exterior Facade',
        date: '2026',
        description: 'Signature Aura 2 BHK residential tower elevation in Baner-Sus, Pune with refuge floors and balcony railings.',
        imageUrl: '/assets/aistudio/Signature_Aura_2_BHK_-_Baner__Pune_d041bb75.jpeg',
        badge: 'Elevation'
      },
      {
        id: 'baner-img-2',
        title: 'Completed Balcony & Tower Facade',
        category: 'elevation',
        stage: 'Facade Finishing',
        date: '2026',
        description: 'Finished exterior balconies, glazing, and geometric framing across the Signature Aura Baner tower.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.21_PM__1__571c2df7.jpeg',
        badge: 'Facade'
      },
      {
        id: 'baner-img-3',
        title: 'On-Site RCC Superstructure Progress',
        category: 'construction',
        stage: 'RCC Superstructure',
        date: '2026',
        description: 'Earthquake-resistant RCC frame superstructure progress with active vertical work.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.16_PM__1__77065eb5.jpeg',
        badge: 'RCC Work'
      },
      {
        id: 'baner-img-4',
        title: 'Active Tower & Crane Site View',
        category: 'construction',
        stage: 'Superstructure',
        date: '2026',
        description: 'On-site tower crane and structural slab progress at Baner-Sus.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.17_PM_1f9bd26e.jpeg',
        badge: 'Site Progress'
      },
      {
        id: 'baner-img-5',
        title: 'Construction Staging & Work Area',
        category: 'construction',
        stage: 'Active Construction',
        date: '2026',
        description: 'Dedicated material staging and structural formwork zone at Signature Aura Baner.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.18_PM_d533eed5.jpeg',
        badge: 'Site Work'
      },
      {
        id: 'baner-img-6',
        title: 'Site Structure & Equipment Progress',
        category: 'construction',
        stage: 'Active Construction',
        date: '2026',
        description: 'Ongoing structural fabrication and site execution aligned to the Q4 2026 handover schedule.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.18_PM__1__4bee11d2.jpeg',
        badge: 'Site Work'
      }
    ],
    constructionMilestones: [
      { stage: 'Excavation & Raft Foundation', progressPercentage: 100, targetDate: 'Q3 2025', status: 'Completed' },
      { stage: 'RCC Superstructure & Slab Casting', progressPercentage: 80, targetDate: 'Q2 2026', status: 'In Progress' },
      { stage: 'Brick Masonry & Internal Plastering', progressPercentage: 65, targetDate: 'Q3 2026', status: 'In Progress' },
      { stage: 'Concealed Electrical & Plumbing (MEP)', progressPercentage: 45, targetDate: 'Q3 2026', status: 'In Progress' },
      { stage: 'Exterior Texture Paint & Balcony Railings', progressPercentage: 25, targetDate: 'Q4 2026', status: 'Upcoming' },
      { stage: 'Final Handover & Possession', progressPercentage: 0, targetDate: 'Q4 2026', status: 'Upcoming' }
    ],
    overview: 'Signature Aura Baner presents carefully engineered 2 BHK homes starting at ₹ 45 Lakh (project range ₹ 40 Lakh – ₹ 75 Lakh). Situated in the high-demand Baner-Sus corridor of Pune, just moments from Nanaware Bridge and Hinjawadi IT Park. Designed with earthquake-resistant RCC frame structure, teak wood accent aesthetics, cross-ventilation balconies, and complete MahaRERA certifications.',
    highlights: [
      'Unbeatable ₹ 45 Lakh starting price in high-appreciation Baner (₹ 40L – ₹ 75L range)',
      'Active on-site construction with scheduled Q4 2026 possession',
      'Quick 15-minute commute to Hinjawadi Rajiv Gandhi Infotech Park',
      'Zero brokerage for direct advisory buyers with approved home loans'
    ],
    brochureUrl: '#',
    isFeatured: true
  },
  {
    id: 'proj-5',
    slug: 'signature-aura-sky-mumbai',
    title: 'Aura Sky Panvel, Mumbai',
    developer: 'Signature Aura Developers Pvt. Ltd.',
    tagline: 'High-rise tower residences in New Panvel near Atal Setu & Navi Mumbai Airport starting at ₹ 85 Lakh',
    city: 'Panvel, Mumbai',
    locality: 'Sector 19, New Panvel, Navi Mumbai – Atal Setu & Airport Corridor',
    status: 'Under Construction',
    completionDate: 'Q2 2027',
    priceStartingFrom: '₹ 85 Lakh (Starting Price)',
    configurations: '2 BHK High-Rise Residences (710 sq.ft. carpet / 960 sq.ft. super)',
    reraNumber: 'P52000052341',
    heroImage: '/assets/aistudio/Aura_Sky_High-Rise_2_BHK_-_Panvel_e1ee7e01.jpeg',
    galleryImages: [
      '/assets/aistudio/Aura_Sky_High-Rise_2_BHK_-_Panvel_e1ee7e01.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.15_PM__2__78fd81ee.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.13_PM_bccc2b12.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.14_PM__2__83176a8d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.07_PM_e830d7e7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.06_PM_2d5e0f46.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.06_PM__2__e2a5c9a4.jpeg'
    ],
    constructionVideos: [],
    constructionGallery: [
      {
        id: 'panvel-img-1',
        title: 'Aura Sky High-Rise 2 BHK - Tower Elevation',
        category: 'elevation',
        stage: 'Tower Elevation',
        date: '2026',
        description: 'Soaring 32-storey high-rise elevation with modern cantilevered balconies in Sector 19, New Panvel.',
        imageUrl: '/assets/aistudio/Aura_Sky_High-Rise_2_BHK_-_Panvel_e1ee7e01.jpeg',
        badge: 'Elevation'
      },
      {
        id: 'panvel-img-2',
        title: 'Exterior Podium & Facade View',
        category: 'elevation',
        stage: 'Exterior & Podium',
        date: '2026',
        description: 'Landscaped podium planter edge and high-rise facade view at Aura Sky Panvel.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.15_PM__2__78fd81ee.jpeg',
        badge: 'Podium View'
      },
      {
        id: 'panvel-img-3',
        title: 'Grand Entrance Lobby & Lift Bank',
        category: 'interiors',
        stage: 'Lobby Finishing',
        date: '2026',
        description: 'Geometric Italian-style marble floor lobby with backlit mosaic murals and three high-speed elevators.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.13_PM_bccc2b12.jpeg',
        badge: 'Lobby'
      },
      {
        id: 'panvel-img-4',
        title: 'Designer Marble Lobby & Sculpture',
        category: 'interiors',
        stage: 'Lobby Interiors',
        date: '2026',
        description: 'Wide arrival lobby perspective featuring sculptural centrepiece and cove-lit ceiling.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.14_PM__2__83176a8d.jpeg',
        badge: 'Interiors'
      },
      {
        id: 'panvel-img-5',
        title: 'Lobby Feature Wall & Art Display',
        category: 'interiors',
        stage: 'Lobby Interiors',
        date: '2026',
        description: 'Bespoke wall paneling, brass inlay detailing, white statement sculpture, and illuminated artwork.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.07_PM_e830d7e7.jpeg',
        badge: 'Lobby Art'
      },
      {
        id: 'panvel-img-6',
        title: 'Backlit Mosaic Mural & Lift Foyer',
        category: 'interiors',
        stage: 'Lift Foyer',
        date: '2026',
        description: 'Hand-crafted illuminated mosaic art wall alongside Lift 01 arrival foyer.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.06_PM_2d5e0f46.jpeg',
        badge: 'Lift Foyer'
      },
      {
        id: 'panvel-img-7',
        title: 'Floor Corridor with Marble Finish',
        category: 'interiors',
        stage: 'Floor Finishing',
        date: '2026',
        description: 'Full-height marble-clad residential floor corridor with recessed ceiling lighting.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.30.06_PM__2__e2a5c9a4.jpeg',
        badge: 'Corridor'
      }
    ],
    constructionMilestones: [
      { stage: 'Deep Piling & 3-Tier Basement Raft', progressPercentage: 100, targetDate: 'Q1 2025', status: 'Completed' },
      { stage: 'Multi-Level Robotic Parking Podium', progressPercentage: 100, targetDate: 'Q4 2025', status: 'Completed' },
      { stage: 'Tower Superstructure & Core Slab Casting', progressPercentage: 68, targetDate: 'Q4 2026', status: 'In Progress' },
      { stage: 'Shear Wall & Balcony Formwork', progressPercentage: 55, targetDate: 'Q1 2027', status: 'In Progress' },
      { stage: 'OTIS High-Speed Elevators & Lift Core', progressPercentage: 40, targetDate: 'Q1 2027', status: 'In Progress' },
      { stage: 'Exterior Glazing, Texture & Handover', progressPercentage: 15, targetDate: 'Q2 2027', status: 'Upcoming' }
    ],
    overview: 'Aura Sky redefines modern high-rise living in New Panvel, Mumbai starting at ₹ 85 Lakh. Soaring 32 storeys with geometric architectural profiles, open horizon balconies, and 25+ lifestyle amenities. Strategically positioned near the Navi Mumbai International Airport, Atal Setu (MTHL), and the Mumbai-Pune Expressway.',
    highlights: [
      'Prime New Panvel high-rise pricing starting at ₹ 85 Lakh (710 sq.ft. carpet)',
      '10-minute access to Navi Mumbai International Airport & Atal Setu corridor',
      'Flexible construction-linked payment plan (CLP) with leading banks',
      'Full MahaRERA compliance (P52000052341) with scheduled handover in Q2 2027'
    ],
    brochureUrl: '#',
    isFeatured: true
  }
];

// --- 3 CORE MAHARASHTRA LOCATIONS (PUNE, NASHIK, PANVEL MUMBAI) ---
export const SAMPLE_LOCATIONS: CityLocation[] = [
  {
    id: 'loc-pune',
    slug: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    tagline: 'Baner-Sus IT corridor, Balewadi High Street & west Pune residences',
    avgPricePerSqFt: '₹ 6,200 / sq.ft.',
    activeListingsCount: 1,
    heroImage: '/assets/aistudio/Signature_Aura_2_BHK_-_Baner__Pune_d041bb75.jpeg',
    description: 'Headquartered in Baner-Sus, Signature Aura curates MahaRERA-verified 2 & 3 BHK residences with direct connectivity to Hinjawadi IT Park, Balewadi Stadium, and the Mumbai-Pune Expressway.',
    popularLocalities: ['Baner-Sus', 'Baner High Street', 'Wakad', 'Hinjawadi Corridor']
  },
  {
    id: 'loc-nashik',
    slug: 'nashik',
    name: 'Nashik',
    state: 'Maharashtra',
    tagline: 'Serene Gangapur Road residences & high-growth Samruddhi corridor',
    avgPricePerSqFt: '₹ 4,800 / sq.ft.',
    activeListingsCount: 1,
    heroImage: '/assets/aistudio/Aura_Greens_3_BHK_-_Gangapur_Road__Nashik_7af8f320.png',
    description: 'Maharashtra’s calmest high-growth residential hub offering spacious, low-density gated living along Gangapur Road, Indira Nagar, and College Road with seamless Samruddhi Mahamarg access.',
    popularLocalities: ['Gangapur Road', 'Indira Nagar', 'College Road', 'Govind Nagar', 'Pathardi Phata']
  },
  {
    id: 'loc-panvel-mumbai',
    slug: 'panvel-mumbai',
    name: 'Panvel, Mumbai',
    state: 'Maharashtra',
    tagline: 'Navi Mumbai International Airport, Atal Setu & New Panvel high-rises',
    avgPricePerSqFt: '₹ 9,600 / sq.ft.',
    activeListingsCount: 2,
    heroImage: '/assets/aistudio/Aura_Sky_High-Rise_2_BHK_-_Panvel_e1ee7e01.jpeg',
    description: 'Mumbai’s premier high-appreciation gateway anchored by the Navi Mumbai International Airport, Atal Setu (MTHL), and the Mumbai-Pune Expressway. Discover verified high-rise residences in New Panvel.',
    popularLocalities: ['New Panvel', 'Panvel Expressway Corridor', 'Atal Setu Approach', 'Kamothe', 'Khanda Colony']
  }
];

// --- VERIFIED CLIENT TESTIMONIALS (PUNE, NASHIK, PANVEL MUMBAI) ---
export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Sandeep & Prachi Kulkarni',
    designation: 'Senior Engineering Manager, Hinjawadi IT Park',
    city: 'Pune',
    rating: 5,
    quote: 'Signature Aura™ made buying our 2 BHK in Baner-Sus completely transparent. Their team walked us through the MahaRERA documents, showed us live RCC construction quality on site, and arranged SBI home loan sanction within a week.',
    avatarUrl: '',
    propertyPurchased: 'Signature Aura 2 BHK - Baner, Pune'
  },
  {
    id: 'test-2',
    clientName: 'Ananya & Rohit Deshmukh',
    designation: 'VP Operations, Navi Mumbai Logistics Hub',
    city: 'Panvel, Mumbai',
    rating: 5,
    quote: 'We were specifically looking in New Panvel because of the International Airport and Atal Setu connectivity. Uma and her advisory desk helped us shortlist Aura Sky and verified every CIDCO and MahaRERA approval before booking.',
    avatarUrl: '',
    propertyPurchased: 'Aura Sky High-Rise 2 BHK - Panvel, Mumbai'
  },
  {
    id: 'test-3',
    clientName: 'Dr. Milind & Sujata Joshi',
    designation: 'Consultant Physician, Gangapur Road',
    city: 'Nashik',
    rating: 5,
    quote: 'Finding a genuinely spacious, ready-to-move 3 BHK on Gangapur Road with clear 30-year title records was our priority. Signature Aura handled the legal title search report and smooth registration without a single hidden charge.',
    avatarUrl: '',
    propertyPurchased: 'Aura Greens 3 BHK - Gangapur Road, Nashik'
  },
  {
    id: 'test-4',
    clientName: 'Vikramaditya Pawar',
    designation: 'Business Owner & NRI Investor (Pune / Dubai)',
    city: 'Pune',
    rating: 5,
    quote: 'From virtual video site walkthroughs to clear construction-linked milestones in Baner-Sus, Rakesh and the Signature Aura team delivered complete peace of mind for our family’s Pune investment.',
    avatarUrl: '',
    propertyPurchased: 'Signature Aura 2 BHK - Baner, Pune'
  },
  {
    id: 'test-5',
    clientName: 'Neha & Amitabh Sawant',
    designation: 'Chartered Accountant & Banker, Mumbai',
    city: 'Panvel, Mumbai',
    rating: 5,
    quote: 'Their property assistant answered our pricing and carpet-area questions late on a Sunday evening, and by Monday we toured Millennium Courtyard in Panvel. Zero GST on a ready OC residence made the decision effortless.',
    avatarUrl: '',
    propertyPurchased: 'Millennium Courtyard 2 BHK - Panvel, Mumbai'
  }
];
