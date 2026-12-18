export const GROUP_METRICS = [
  {
    value: "8+",
    label: "Group Businesses",
    subtext: "Steel, Cement, Paint, Real Estate, Rice & Wholesale",
    icon: "Building2"
  },
  {
    value: "4",
    label: "Branch Hubs",
    subtext: "Gangavathi, Kampli, Basapattana & Hagaribommanahalli",
    icon: "MapPin"
  },
  {
    value: "2,500+",
    label: "Local Farmers",
    subtext: "Partnered for pure paddy procurement & fair prices",
    icon: "Users"
  },
  {
    value: "100%",
    label: "Honest Quality",
    subtext: "Direct factory materials, correct weight & fair bills",
    icon: "ShieldCheck"
  }
];

export const SECTORS = [
  { id: "all", label: "All 8 Businesses", count: 8 },
  { id: "steel-cement", label: "Steel & Cement", count: 3 },
  { id: "paints", label: "Paints & Coatings", count: 2 },
  { id: "real-estate", label: "Real Estate & Plots", count: 1 },
  { id: "agro", label: "Rice Mill & Food", count: 1 },
  { id: "trading", label: "Wholesale & Trading", count: 2 }
];

export const COMPANIES = [
  {
    id: "singam-steels",
    name: "Singam Steels",
    shortName: "Singam Steels",
    sector: "steel-cement",
    sectorLabel: "Steel & Metal",
    location: "Gangavathi",
    locationDistrict: "Koppal District, Karnataka",
    badge: "Strong Building Steel",
    tagline: "Strong Steel Bars for Lasting Homes & Buildings",
    description: "We provide high-strength TMT steel bars, steel beams, and pipes for building safe houses, shops, and large construction projects.",
    overview: "Singam Steels is your trusted source for strong construction steel in Gangavathi and surrounding areas. We supply certified Fe-550D TMT bars directly from top mills with computerized weight slips and fast truck delivery right to your building site.",
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    offerings: [
      { name: "Fe-550D TMT Rebars", desc: "Rust-resistant steel bars that protect your home from cracks and earthquakes" },
      { name: "Steel Beams & Angles", desc: "Heavy iron I-beams, channels, and angles for sheds and roofs" },
      { name: "Square & Round Metal Pipes", desc: "Strong hollow steel pipes for gates, railings, and structural frames" },
      { name: "Colour Roofing Sheets", desc: "Durable metal and polycarbonate sheets for home and godown roofs" },
      { name: "Direct Site Delivery", desc: "Fast truck delivery to your construction site without middleman extra costs" }
    ],
    specs: [
      { label: "Quality Standard", val: "IS Certified 500D / 550D" },
      { label: "Stock Yard", val: "45,000+ sq.ft large storage" },
      { label: "Delivery Area", val: "Gangavathi, Bellary, Koppal, Raichur" },
      { label: "Weight Check", val: "100% Computerized weighbridge" }
    ],
    highlights: ["Original Mill-Direct Steel", "Accurate Digital Weighing", "Same-Day Truck Dispatch"],
    directorRole: "Director – Steel & Building Materials"
  },
  {
    id: "singam-colours",
    name: "Singam Colours",
    shortName: "Singam Colours",
    sector: "paints",
    sectorLabel: "Paints & Wall Care",
    location: "Gangavathi",
    locationDistrict: "Koppal District, Karnataka",
    badge: "Official Headquarters",
    tagline: "Colours That Roar — Beautiful & Long-Lasting Wall Paints",
    description: "Premium wall paints, waterproof coatings, and computer colour mixing with over 5,000 beautiful shades for homes and commercial buildings.",
    overview: "Singam Colours is the flagship paint brand of Singam Groups. As seen in our Gangavathi head office, we help you transform your home with bright, washable, weather-proof paints and waterproof sealants that protect your walls from rain and dampness for years.",
    image: "/images/singam-colours-ceo.jpg", // Official real office photo!
    coverImage: "/images/singam-colours-ceo.jpg",
    offerings: [
      { name: "Luxury Interior Wall Paints", desc: "Smooth, washable, low-smell paints that keep inside walls clean and shining" },
      { name: "Weather-Proof Exterior Paints", desc: "Strong outside wall paints that resist hot sun, heavy rain, and green moss" },
      { name: "Waterproofing Wall & Roof Sealants", desc: "Stops terrace leakage, damp walls, and paint peeling with advanced sealants" },
      { name: "2-in-1 Singam Paints & Primer", desc: "High-covering paint with primer built-in for faster painting and lower cost" },
      { name: "Computerized Colour Tinting", desc: "Over 5,000 custom colours mixed with computerized precision in 2 minutes" }
    ],
    specs: [
      { label: "Colour Choices", val: "5,000+ Computer shades" },
      { label: "Formula", val: "Zero lead & safe for families" },
      { label: "Protection", val: "Up to 8–10 years weather shield" },
      { label: "Free Support", val: "Free wall moisture check & colour advice" }
    ],
    highlights: ["Official Singam Colours Hub", "5,000+ Computerized Shades", "Wall Moisture Testing"],
    directorRole: "CEO & Managing Director – Singam Colours"
  },
  {
    id: "singam-steels-colours",
    name: "Singam Steels & Colours",
    shortName: "Steels & Colours (Kampli)",
    sector: "steel-cement",
    sectorLabel: "Steel & Paints",
    location: "Kampli",
    locationDistrict: "Bellary / Vijayanagara Border, Karnataka",
    badge: "Two-in-One Mega Store",
    tagline: "Steel and Paint Under One Roof in Kampli",
    description: "A complete one-stop building store in Kampli where contractors and homeowners can buy steel, cement, and paints together in one visit.",
    overview: "Located right on the main commercial road in Kampli, Singam Steels & Colours saves you time and transport costs. Instead of running to different shops, you can order your foundation steel, roofing sheets, and home paints together in one single bill with express local delivery.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?auto=format&fit=crop&w=1600&q=80",
    offerings: [
      { name: "Steel + Paint Combo Package", desc: "Combined supply and discount billing for complete house building" },
      { name: "All TMT Rebar Sizes (8mm to 32mm)", desc: "Fresh stock of genuine steel bars always ready for instant pickup" },
      { name: "Singam Colours & Decorative Paints", desc: "Full range of wall emulsions, distempers, and synthetic enamels" },
      { name: "Hardware & Welding Accessories", desc: "Welding rods, cut-off wheels, binding wire, and construction tools" },
      { name: "Fast Local Kampli Delivery", desc: "Dedicated delivery autos and mini-trucks serving Kampli and river villages" }
    ],
    specs: [
      { label: "Store Format", val: "Integrated Retail + Wholesale" },
      { label: "Fleet", val: "Local trucks for quick delivery" },
      { label: "Customers", val: "Home builders & local contractors" },
      { label: "Speed", val: "Delivered within 2–4 hours locally" }
    ],
    highlights: ["One-Stop Shopping in Kampli", "Combo Building Discounts", "Fast Town Delivery"],
    directorRole: "Director – Kampli Branch Operations"
  },
  {
    id: "sai-steels-cement",
    name: "Sai Steels & Cement",
    shortName: "Sai Steels & Cement",
    sector: "steel-cement",
    sectorLabel: "Cement & Steel",
    location: "Hagaribommanahalli (Hb.Hali)",
    locationDistrict: "Vijayanagara District, Karnataka",
    badge: "Strong Foundations",
    tagline: "Top Brand Cement and Steel in Hagaribommanahalli",
    description: "Certified cement from India's top companies and high-grade construction steel for building strong, long-lasting houses and buildings.",
    overview: "Sai Steels & Cement is the most dependable building supplier in Hagaribommanahalli (Hb.Hali) and surrounding taluks. We keep fresh, dry bags of certified cement from India's best brands along with primary TMT steel bars so your construction never stops.",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=80",
    offerings: [
      { name: "Grade 53 & 43 OPC Cement", desc: "High-strength cement for fast pillar and roof slab casting" },
      { name: "PPC & Slag Waterproof Cement", desc: "Smooth plastering cement that prevents wall cracks and water dampness" },
      { name: "Primary Brand TMT Rebars", desc: "Tested steel bars with correct bendability for house pillars" },
      { name: "Fiber & Cement Roofing Sheets", desc: "Affordable, cool roofing sheets for farm sheds and storehouses" },
      { name: "Bulk Truckloads for Big Projects", desc: "Direct plant truck delivery for apartments, schools, and government works" }
    ],
    specs: [
      { label: "Cement Storage", val: "Dry, moisture-free 500 MT godown" },
      { label: "Brands Handled", val: "UltraTech, JSW, ACC, Birla, Zuari" },
      { label: "Area Covered", val: "Hb.Hali, Mariyammanahalli, Kottur" },
      { label: "Fresh Stock", val: "Direct weekly factory dispatches" }
    ],
    highlights: ["Always Fresh Factory Cement", "Tested TMT Steel", "Wholesale & Retail Counter"],
    directorRole: "Director – Steel & Cement Distribution"
  },
  {
    id: "singam-developers",
    name: "Singam Developers",
    shortName: "Singam Developers",
    sector: "real-estate",
    sectorLabel: "Land & Plots",
    location: "Gangavathi",
    locationDistrict: "Koppal District, Karnataka",
    badge: "100% Legal Plots",
    tagline: "Clear-Title Residential Plots & Prime Commercial Spaces",
    description: "Approved residential layouts and commercial plots in Gangavathi with tar roads, water pipelines, electricity, and clean government papers.",
    overview: "Singam Developers helps families and investors buy safe, approved land in Gangavathi. Every layout we develop has 100% legal title, broad asphalt roads, drainage systems, park spaces, and bank loan approvals, giving you complete peace of mind for your future home.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1600&q=80",
    offerings: [
      { name: "KUDA & Town Approved Layouts", desc: "Gated residential plots with legal survey numbers and clear title documents" },
      { name: "Wide Tar Roads & Street Lights", desc: "Asphalted avenues with underground drainage, rainwater pipes, and LED lights" },
      { name: "Prime Main Road Commercial Sites", desc: "High-value commercial plots on Gangavathi highway for shops and offices" },
      { name: "Bank Loan Assistance", desc: "Pre-approved home loans from leading nationalized and private banks" },
      { name: "Transparent Government Registration", desc: "Straightforward spot registration with zero legal complications" }
    ],
    specs: [
      { label: "Total Land", val: "75+ Acres developed" },
      { label: "Approvals", val: "100% Government & RERA compliant" },
      { label: "Happy Buyers", val: "Over 1,200+ satisfied families" },
      { label: "Facilities", val: "Parks, avenue trees & clean water" }
    ],
    highlights: ["100% Clear Property Titles", "Prime Locations in Gangavathi", "Easy Bank Loan Approvals"],
    directorRole: "Director – Real Estate & Land Development"
  },
  {
    id: "singam-rice-corporation",
    name: "Singam Rice Corporation",
    shortName: "Singam Rice Corp",
    sector: "agro",
    sectorLabel: "Paddy & Rice Mill",
    location: "Gangavathi",
    locationDistrict: "The Rice Bowl of Karnataka",
    badge: "Clean Sortex Rice",
    tagline: "Pure, Aromatic Sona Masoori Rice from Gangavathi",
    description: "Modern rice milling and laser cleaning technology delivering high-quality Sona Masoori rice directly from local Tungabhadra farmers.",
    overview: "Gangavathi is known across India as the 'Rice Bowl of Karnataka'. At Singam Rice Corporation, we work directly with thousands of hardworking paddy farmers along the Tungabhadra river. Using modern laser color sorters, we remove stones and black grains to give your family pure, sweet, non-sticky rice.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=80",
    offerings: [
      { name: "Aged Sona Masoori Raw Rice", desc: "Naturally aged light rice that is easy to digest and perfect for daily family meals" },
      { name: "Steam & Parboiled Rice", desc: "Nutrient-rich parboiled rice preferred for hotel catering and healthy diets" },
      { name: "100% Laser Sortex Cleaned", desc: "Camera optical sorting ensures zero black grains, zero dust, and zero stones" },
      { name: "10kg, 25kg & 50kg Bags", desc: "Hygienic moisture-lock bags packaged for families, shops, and institutions" },
      { name: "Fair Price for Local Farmers", desc: "Direct procurement at the farmgate with fair rates and immediate cash settlement" }
    ],
    specs: [
      { label: "Milling Rate", val: "120 Tonnes every day" },
      { label: "Paddy Source", val: "Fresh Tungabhadra canal fields" },
      { label: "Cleaning Tech", val: "Multi-camera laser Sortex machines" },
      { label: "Distribution", val: "Supplied across Karnataka & neighboring states" }
    ],
    highlights: ["100% Natural Aged Paddy", "Zero Stones & Laser Cleaned", "Supporting 2,500+ Farmers"],
    directorRole: "Director – Rice Milling & Agriculture"
  },
  {
    id: "singam-trade",
    name: "Singam Trade",
    shortName: "Singam Trade",
    sector: "trading",
    sectorLabel: "Wholesale & Goods",
    location: "Gangavathi",
    locationDistrict: "Koppal District, Karnataka",
    badge: "B2B Wholesale Hub",
    tagline: "Fast & Reliable Wholesale Supply for Businesses",
    description: "Bulk trading and wholesale delivery of building goods, metals, and agricultural commodities across North Karnataka.",
    overview: "Singam Trade is the central trading arm of Singam Groups. We handle high-volume procurement and wholesale supply of building materials and agricultural produce. With our large warehouses and fleet of transport vehicles, we ensure businesses get materials on time at the best market prices.",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80",
    offerings: [
      { name: "Bulk Building Raw Materials", desc: "Supplying bulk iron, metal pipes, and construction hardware at wholesale rates" },
      { name: "Farm Crop & Grain Trading", desc: "Wholesale buying and selling of paddy, pulses, and regional harvest crops" },
      { name: "Inter-District Truck Transport", desc: "Reliable transport fleet ensuring safe and fast delivery between districts" },
      { name: "Government & Contractor Supply", desc: "Supplying bulk materials on tender contracts for road and building projects" },
      { name: "Friendly Trade Credit", desc: "Reliable credit support for regular local dealers and shop owners" }
    ],
    specs: [
      { label: "Yearly Supply", val: "150,000+ Tonnes moved" },
      { label: "Warehousing", val: "80,000 sq.ft covered space" },
      { label: "Transport Fleet", val: "30+ Dedicated transport vehicles" },
      { label: "Partners", val: "Serving 400+ wholesale dealers" }
    ],
    highlights: ["Best Wholesale Rates", "High Warehouse Stock", "Prompt Truck Deliveries"],
    directorRole: "Director – Trade & Logistics"
  },
  {
    id: "sbl-tradess",
    name: "SBL Tradess",
    shortName: "SBL Tradess (Basapattana)",
    sector: "trading",
    sectorLabel: "Village Material Supply",
    location: "Basapattana",
    locationDistrict: "Davangere / Bellary Border Corridor, Karnataka",
    badge: "Local Town Depot",
    tagline: "Building Materials Closer to Your Village & Site",
    description: "Reliable local supply depot in Basapattana providing cement, steel, pipes, and hardware to village builders and farmers.",
    overview: "SBL Tradess in Basapattana makes it easy for village contractors, panchayats, and farmers to get quality building materials without traveling far to distant cities. We keep honest prices, friendly service, and all essential materials in stock every day.",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=80",
    offerings: [
      { name: "Daily Builder Hardware & Cement", desc: "Full stock of cement bags, TMT rebars, binding wire, and iron nails" },
      { name: "Farm & Shed Materials", desc: "Galvanized fencing wire, water pump pipes, and shed roofing sheets" },
      { name: "Paints & Waterproof Primers", desc: "Wall paints and damp-proof chemicals for home touch-ups and fresh building" },
      { name: "Village Doorstep Delivery", desc: "Small vehicle delivery right to village building sites and farmhouses" },
      { name: "Flexible Small-Batch Orders", desc: "Buy exactly what you need for small home repairs or large constructions" }
    ],
    specs: [
      { label: "Depot Location", val: "Main Road, Basapattana" },
      { label: "Service Area", val: "45+ Surrounding villages" },
      { label: "Items in Stock", val: "800+ Construction items" },
      { label: "Customer Focus", val: "Local builders & farming families" }
    ],
    highlights: ["Near Your Village", "Friendly Local Service", "Fair & Honest Pricing"],
    directorRole: "Director – Regional Hubs & Distribution"
  }
];

export const LEADERSHIP = [
  {
    id: "director-singam-colours",
    name: "Shri. Founder & CEO",
    role: "CEO & Managing Director – Singam Colours",
    tagline: "Leading Singam Colours & Group Expansion",
    bio: "The driving visionary behind Singam Colours and the modern expansion of Singam Groups. Under his leadership from the Gangavathi corporate office, Singam Colours has introduced 'Colours That Roar'—high-performance paints, automated tinting, and quality building supplies that beautify thousands of homes across Karnataka.",
    image: "/images/singam-colours-ceo.jpg", // The actual photo from the user!
    isRealPhoto: true,
    focus: ["Singam Colours", "Quality Standards", "Group Growth"]
  },
  {
    id: "director-steel-cement",
    name: "Director – Steel & Cement",
    role: "Director – Heavy Infrastructure & Factory Supply",
    tagline: "Overseeing Primary Steel & Cement Dispatches",
    bio: "With over 25 years of hands-on experience in construction materials, he manages our major steel yards in Gangavathi, Kampli, and Hagaribommanahalli. He ensures every bag of cement and every ton of steel delivered has 100% genuine factory certification.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    isRealPhoto: false,
    focus: ["TMT Steel", "Top Cement Brands", "Contractor Relations"]
  },
  {
    id: "director-real-estate",
    name: "Director – Real Estate & Land",
    role: "Director – Plotted Layouts & Town Planning",
    tagline: "Creating Clean-Title Gated Communities",
    bio: "Guiding Singam Developers, he focuses on safe, 100% legal residential layouts in Gangavathi. His commitment to proper government approvals, wide roads, and clear documentation ensures every family's land investment is completely safe and appreciating.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    isRealPhoto: false,
    focus: ["KUDA Layouts", "Clear Legal Titles", "Infrastructure Planning"]
  },
  {
    id: "director-agro-trade",
    name: "Director – Rice Milling & Wholesale",
    role: "Director – Rice Corporation & Regional Trade",
    tagline: "Empowering Local Farmers & Grain Logistics",
    bio: "Spearheading Singam Rice Corporation, he works closely with over 2,500 paddy farmers across the Tungabhadra basin. He oversees our modern laser Sortex milling machinery, guaranteeing pure, clean Sona Masoori rice for families across South India.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    isRealPhoto: false,
    focus: ["Farmer Partnerships", "Laser Sortex Milling", "SBL Tradess"]
  }
];

export const REGIONAL_HUBS = [
  {
    id: "gangavathi",
    name: "Gangavathi",
    title: "Head Office & Main Operations Hub",
    badge: "Corporate Headquarters",
    district: "Koppal District, Karnataka",
    description: "The main headquarters of Singam Groups. Here you will find our executive corporate office, Singam Colours flagship paint showroom and tinting lab, Singam Steels stockyard, Singam Developers office, and Singam Rice Corporation's modern Sortex mill.",
    image: "/images/singam-colours-ceo.jpg",
    companies: [
      "Singam Colours",
      "Singam Steels",
      "Singam Developers",
      "Singam Rice Corporation",
      "Singam Trade"
    ],
    facilities: "Executive boardroom, 120,000 sq.ft warehousing, computerized weighbridge & high-speed rice sorter",
    significance: "The central economic heart of the Tungabhadra agricultural and construction corridor."
  },
  {
    id: "kampli",
    name: "Kampli",
    title: "Integrated Steel & Paint Mega-Store",
    badge: "Steel & Paint Hub",
    district: "Bellary / Vijayanagara Border",
    description: "Our Kampli branch gives local builders and homeowners a two-in-one store where they can buy high-strength steel rebars and Singam Colours decorative paints together under one roof.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    companies: [
      "Singam Steels & Colours"
    ],
    facilities: "Heavy steel staging yard, automated paint tinting machine, local delivery trucks",
    significance: "Serving Kampli town and nearby river villages with quick, reliable 2–4 hour delivery."
  },
  {
    id: "basapattana",
    name: "Basapattana",
    title: "Local Building Material Depot",
    badge: "Village Supply Depot",
    district: "Davangere / Bellary Border",
    description: "SBL Tradess in Basapattana brings genuine cement, steel, pipes, and hardware closer to village builders and farmers, saving long trips to big cities.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    companies: [
      "SBL Tradess"
    ],
    facilities: "35,000 sq.ft storage depot, wholesale counter, farmer supply yard",
    significance: "Direct supply line for more than 45 surrounding village panchayats and rural builders."
  },
  {
    id: "hagaribommanahalli",
    name: "Hagaribommanahalli (Hb.Hali)",
    title: "Cement & Foundation Materials Yard",
    badge: "Foundation Terminal",
    district: "Vijayanagara District, Karnataka",
    description: "Home to Sai Steels & Cement, supplying fresh bags of top-brand cement and certified TMT steel for home builders, contractors, and public works across Vijayanagara.",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
    companies: [
      "Sai Steels & Cement"
    ],
    facilities: "500 MT dry cement storage godown, steel cutting and bending equipment",
    significance: "Key supply artery for Hagaribommanahalli, Kottur, and Mariyammanahalli."
  }
];

export const CORPORATE_VALUES = [
  {
    icon: "Shield",
    title: "Honest & Fair Pricing",
    desc: "Correct digital weights, original factory bills, and fair direct rates with zero hidden charges."
  },
  {
    icon: "Target",
    title: "Guaranteed Quality",
    desc: "Only certified TMT steel, genuine brand cement, tested long-life paints, and pure laser-cleaned rice."
  },
  {
    icon: "Users",
    title: "Farmer & Community Care",
    desc: "We work directly with 2,500+ local farmers and create steady jobs for local youth across our 4 hubs."
  },
  {
    icon: "TrendingUp",
    title: "Build Together, Grow Together",
    desc: "When you build a strong home or grow your business with us, our entire region grows together."
  }
];
