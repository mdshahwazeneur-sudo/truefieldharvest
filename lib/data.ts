export interface Product {
    id: string;
    name: string;
    farmName: string;
    location: string;
    price: number;
    unit: string;
    image: string;
    category: string;
    harvestTime: string;
    freshness: string;
    organic: boolean;
    rating: number;
    description: string;
}

export interface GIFruit {
    id: string;
    name: string;
    giTag: string;
    origin: string;
    state: string;
    season: string;
    image: string;
    price: number;
    unit: string;
    story: string;
    description: string;
    rating: number;
    available: boolean;
}

export const products: Product[] = [
    {
        id: "1",
        name: "Fresh Spinach Bundle",
        farmName: "Green Valley Farm",
        location: "Nashik, Maharashtra",
        price: 35,
        unit: "250g",
        image: "🥬",
        category: "Leafy Greens",
        harvestTime: "Tomorrow 6 AM",
        freshness: "Harvested to doorstep in 4 hours",
        organic: true,
        rating: 4.8,
        description: "Tender baby spinach leaves, organically grown without pesticides.",
    },
    {
        id: "2",
        name: "Desi Tomatoes",
        farmName: "Sunrise Organics",
        location: "Pune, Maharashtra",
        price: 45,
        unit: "500g",
        image: "🍅",
        category: "Vegetables",
        harvestTime: "Tomorrow 5:30 AM",
        freshness: "Field-fresh, vine-ripened",
        organic: true,
        rating: 4.9,
        description: "Naturally ripened on the vine. The way tomatoes should taste.",
    },
    {
        id: "3",
        name: "Farm Fresh Eggs",
        farmName: "Happy Hens Farm",
        location: "Lonavala, Maharashtra",
        price: 85,
        unit: "6 pcs",
        image: "🥚",
        category: "Dairy & Eggs",
        harvestTime: "Tomorrow 7 AM",
        freshness: "Collected this morning",
        organic: true,
        rating: 4.7,
        description: "Free-range eggs from pasture-raised hens. Rich, golden yolks.",
    },
    {
        id: "4",
        name: "Lady Finger (Bhindi)",
        farmName: "Kisan Fresh",
        location: "Satara, Maharashtra",
        price: 30,
        unit: "250g",
        image: "🫛",
        category: "Vegetables",
        harvestTime: "Tomorrow 6 AM",
        freshness: "Picked at dawn",
        organic: false,
        rating: 4.6,
        description: "Tender, young okra. Perfect for sabzi or crispy bhindi fry.",
    },
    {
        id: "5",
        name: "Fresh Coriander",
        farmName: "Herbal Gardens",
        location: "Kolhapur, Maharashtra",
        price: 15,
        unit: "100g",
        image: "🌿",
        category: "Herbs",
        harvestTime: "Tomorrow 5 AM",
        freshness: "Cut-to-order freshness",
        organic: true,
        rating: 4.9,
        description: "Aromatic, hand-picked coriander. Makes every dish come alive.",
    },
    {
        id: "6",
        name: "Baby Potatoes",
        farmName: "Root & Earth",
        location: "Nagpur, Maharashtra",
        price: 40,
        unit: "500g",
        image: "🥔",
        category: "Root Vegetables",
        harvestTime: "Tomorrow 6:30 AM",
        freshness: "Earth-fresh, unwashed",
        organic: false,
        rating: 4.5,
        description: "Small, creamy baby potatoes perfect for dum aloo or roasting.",
    },
    {
        id: "7",
        name: "Green Chillies",
        farmName: "Spice Route Farm",
        location: "Sangli, Maharashtra",
        price: 20,
        unit: "100g",
        image: "🌶️",
        category: "Spices",
        harvestTime: "Tomorrow 5:30 AM",
        freshness: "Garden-fresh heat",
        organic: true,
        rating: 4.7,
        description: "Perfectly hot green chillies. Adds zing to any dish.",
    },
    {
        id: "8",
        name: "Fresh Mint Leaves",
        farmName: "Herbal Gardens",
        location: "Kolhapur, Maharashtra",
        price: 20,
        unit: "100g",
        image: "🍃",
        category: "Herbs",
        harvestTime: "Tomorrow 5 AM",
        freshness: "Morning dew freshness",
        organic: true,
        rating: 4.8,
        description: "Cool, refreshing mint. Ideal for chutneys, raitas, and drinks.",
    },
];

export const giFruits: GIFruit[] = [
    {
        id: "gi-1",
        name: "Alphonso Mango",
        giTag: "Ratnagiri Alphonso Mango",
        origin: "Ratnagiri & Devgad",
        state: "Maharashtra",
        season: "April – June",
        image: "🥭",
        price: 800,
        unit: "dozen",
        story: "The 'King of Mangoes' — Alphonso from Ratnagiri has a GI tag that protects its heritage. Each fruit is sun-ripened on centuries-old orchards along the Konkan coast. The unique microclimate of laterite soil and Arabian sea breeze gives it the unmistakable saffron hue, buttery texture, and complex sweetness that no other mango can replicate.",
        description: "GI-tagged Alphonso mangoes from Ratnagiri. Hand-picked, naturally ripened.",
        rating: 5.0,
        available: true,
    },
    {
        id: "gi-2",
        name: "Darjeeling Tea",
        giTag: "Darjeeling Tea",
        origin: "Darjeeling Hills",
        state: "West Bengal",
        season: "March – November",
        image: "🍵",
        price: 450,
        unit: "250g",
        story: "Known as the 'Champagne of Teas,' Darjeeling tea grows at elevations of 2,000+ meters in the misty Himalayan foothills. First flush leaves picked in spring carry a delicate muscatel flavor that tea connoisseurs worldwide covet. Each garden has its own micro-terroir, producing unique notes.",
        description: "First flush Darjeeling tea from heritage tea estates.",
        rating: 4.9,
        available: true,
    },
    {
        id: "gi-3",
        name: "Banaras Langda Mango",
        giTag: "Banaras Langda Mango",
        origin: "Varanasi",
        state: "Uttar Pradesh",
        season: "July – August",
        image: "🥭",
        price: 350,
        unit: "dozen",
        story: "The Langda mango of Banaras is named after its slightly flat shape (langda). Grown in the ancient orchards of Varanasi for centuries, it has a distinctly sweet and slightly tangy flavor with thin, green skin. It's a monsoon favourite that marks the peak of mango season in North India.",
        description: "Heritage Langda mangoes from Varanasi orchards.",
        rating: 4.7,
        available: false,
    },
    {
        id: "gi-4",
        name: "Nagpur Orange",
        giTag: "Nagpur Orange",
        origin: "Nagpur",
        state: "Maharashtra",
        season: "November – March",
        image: "🍊",
        price: 180,
        unit: "kg",
        story: "Nagpur, the 'Orange City' of India, produces mandarins that are bursting with juice and sweetness. The black cotton soil and extreme temperatures create fruits with an exceptional sugar-acid balance. These oranges have been traded along ancient routes for centuries.",
        description: "Sweet, juicy Nagpur mandarins with intense citrus flavor.",
        rating: 4.6,
        available: true,
    },
    {
        id: "gi-5",
        name: "Kashmir Saffron",
        giTag: "Kashmir Saffron",
        origin: "Pampore",
        state: "Jammu & Kashmir",
        season: "October – November",
        image: "🌸",
        price: 1200,
        unit: "2g",
        story: "Kashmir Saffron, or 'Kesar', is harvested from the fields of Pampore at dawn, when the crocus flowers first bloom. It takes over 150,000 flowers to produce just 1 kg of saffron, making it worth more than gold. Its deep crimson threads carry an aroma and flavor unlike any other saffron in the world.",
        description: "Premium hand-harvested Kashmir saffron threads.",
        rating: 5.0,
        available: true,
    },
    {
        id: "gi-6",
        name: "Coorg Arabica Coffee",
        giTag: "Coorg Arabica Coffee",
        origin: "Kodagu (Coorg)",
        state: "Karnataka",
        season: "Year-round",
        image: "☕",
        price: 550,
        unit: "250g",
        story: "Grown under the dense canopy of silver oak and jackfruit trees in the Western Ghats, Coorg Arabica coffee is shade-grown at high altitudes. The beans develop slowly, concentrating their complex flavors — notes of dark chocolate, spice, and citrus that make Indian specialty coffee stand apart on the global stage.",
        description: "Shade-grown single-origin Arabica from Coorg estates.",
        rating: 4.8,
        available: true,
    },
    {
        id: "gi-7",
        name: "Langda Mango",
        giTag: "Bihar Langda Mango",
        origin: "Bhagalpur & Darbhanga",
        state: "Bihar",
        season: "May – June",
        image: "🥭",
        price: 300,
        unit: "dozen",
        story: "The Langda mango of Bihar is a cherished summer delicacy, cultivated in the fertile Gangetic plains of Bhagalpur and Darbhanga for generations. Its green skin hides a fibreless, intensely sweet pulp with a signature aroma that fills the room. The alluvial soil and hot Bihar summers create the perfect conditions for this heritage variety, making it a must-have for every mango lover.",
        description: "GI-tagged Langda mangoes from Bihar's Gangetic plains. Sweet, aromatic, and fibreless.",
        rating: 4.7,
        available: true,
    },
    {
        id: "gi-8",
        name: "Shahi Litchi",
        giTag: "Bihar Shahi Litchi",
        origin: "Muzaffarpur",
        state: "Bihar",
        season: "May – June",
        image: "🫐",
        price: 250,
        unit: "kg",
        story: "The Shahi Litchi of Muzaffarpur is the crown jewel of Indian litchis, carrying a GI tag that certifies its unmatched quality. Grown in the orchards of north Bihar's Muzaffarpur district, these litchis are prized for their large size, juicy translucent flesh, and a sweet-floral flavor with a hint of rose. The region's unique microclimate — hot days, cool nights, and the proximity to the Himalayan foothills — brings out the 'Shahi' (royal) character in every fruit.",
        description: "GI-tagged Shahi Litchi from Muzaffarpur. Juicy, fragrant, and royally sweet.",
        rating: 4.9,
        available: true,
    },
];

export interface FarmProduct {
    name: string;
    emoji: string;
    season: string;
    available: boolean;
    price: number;
    unit: string;
}

export interface Farm {
    id: string;
    name: string;
    location: string;
    state: string;
    description: string;
    story: string;
    emoji: string;
    established: string;
    specialties: string[];
    certifications: string[];
    rating: number;
    distance: string;
    products: FarmProduct[];
}

export const farms: Farm[] = [
    {
        id: "farm-1",
        name: "Green Valley Organics",
        location: "Nashik, Maharashtra",
        state: "Maharashtra",
        description: "A 25-acre organic farm nestled in the Western Ghats, specializing in leafy greens and seasonal vegetables.",
        story: "Started by the Patil family in 2005, Green Valley was one of the first fully certified organic farms in Nashik. What began as a small 3-acre plot has grown into a vibrant 25-acre haven, supplying fresh greens to over 500 families weekly. They use traditional composting, drip irrigation, and crop rotation to keep the soil rich and the produce pesticide-free.",
        emoji: "🌿",
        established: "2005",
        specialties: ["Leafy Greens", "Herbs", "Microgreens"],
        certifications: ["India Organic", "NPOP Certified"],
        rating: 4.9,
        distance: "12 km",
        products: [
            { name: "Baby Spinach", emoji: "🥬", season: "Year-round", available: true, price: 35, unit: "250g" },
            { name: "Fresh Coriander", emoji: "🌿", season: "Year-round", available: true, price: 15, unit: "100g" },
            { name: "Mint Leaves", emoji: "🍃", season: "Year-round", available: true, price: 20, unit: "100g" },
            { name: "Microgreens Mix", emoji: "🌱", season: "Year-round", available: true, price: 90, unit: "100g" },
            { name: "Methi (Fenugreek)", emoji: "🥬", season: "Oct – Mar", available: true, price: 25, unit: "250g" },
            { name: "Lettuce Varieties", emoji: "🥗", season: "Nov – Feb", available: false, price: 60, unit: "200g" },
        ],
    },
    {
        id: "farm-2",
        name: "Sunrise Agri Farm",
        location: "Pune, Maharashtra",
        state: "Maharashtra",
        description: "Family-run farm known for vine-ripened tomatoes and exotic vegetables, practicing natural farming for 15 years.",
        story: "Ravi and Meena Sharma left their IT careers to return to their ancestral land in Pune. Sunrise Agri Farm is their labor of love — a place where desi tomato varieties that were nearly extinct are now thriving again. They practice zero-budget natural farming and have built a seed bank preserving 40+ heirloom vegetable varieties.",
        emoji: "🌅",
        established: "2010",
        specialties: ["Heirloom Tomatoes", "Exotic Vegetables", "Root Vegetables"],
        certifications: ["PGS-India Certified", "Seed Saver Network"],
        rating: 4.8,
        distance: "18 km",
        products: [
            { name: "Desi Tomatoes", emoji: "🍅", season: "Year-round", available: true, price: 45, unit: "500g" },
            { name: "Cherry Tomatoes", emoji: "🍅", season: "Nov – Mar", available: true, price: 80, unit: "250g" },
            { name: "Baby Potatoes", emoji: "🥔", season: "Dec – Mar", available: true, price: 40, unit: "500g" },
            { name: "Purple Carrots", emoji: "🥕", season: "Nov – Feb", available: false, price: 55, unit: "250g" },
            { name: "Zucchini", emoji: "🥒", season: "Oct – Mar", available: true, price: 50, unit: "250g" },
            { name: "Bell Peppers", emoji: "🫑", season: "Year-round", available: true, price: 60, unit: "250g" },
        ],
    },
    {
        id: "farm-3",
        name: "Kisan Fresh Farms",
        location: "Satara, Maharashtra",
        state: "Maharashtra",
        description: "A cooperative of 12 small farmers growing seasonal vegetables using traditional and sustainable methods.",
        story: "Kisan Fresh isn't a single farm — it's a cooperative of 12 smallholder families in Satara who came together to sell directly to consumers. By pooling resources, they've eliminated middlemen, invested in drip irrigation, and built cold chain infrastructure. Each family specializes in 2-3 crops, ensuring expertise and consistent quality across the portfolio.",
        emoji: "👨‍🌾",
        established: "2015",
        specialties: ["Seasonal Vegetables", "Spices", "Pulses"],
        certifications: ["Fair Trade", "Rainwater Harvesting Certified"],
        rating: 4.7,
        distance: "35 km",
        products: [
            { name: "Lady Finger (Bhindi)", emoji: "🫛", season: "Mar – Oct", available: true, price: 30, unit: "250g" },
            { name: "Green Chillies", emoji: "🌶️", season: "Year-round", available: true, price: 20, unit: "100g" },
            { name: "Brinjal Varieties", emoji: "🍆", season: "Year-round", available: true, price: 35, unit: "500g" },
            { name: "Fresh Turmeric", emoji: "🟡", season: "Jan – Mar", available: true, price: 45, unit: "250g" },
            { name: "Cluster Beans (Gavar)", emoji: "🫛", season: "Jun – Sep", available: false, price: 30, unit: "250g" },
            { name: "Toor Dal", emoji: "🫘", season: "Nov – Feb", available: true, price: 120, unit: "500g" },
        ],
    },
    {
        id: "farm-4",
        name: "Happy Hens Homestead",
        location: "Lonavala, Maharashtra",
        state: "Maharashtra",
        description: "Ethical poultry and dairy farm in the cool climes of Lonavala, focused on animal welfare and pasture-raised produce.",
        story: "Dr. Anita Joshi, a veterinarian, founded Happy Hens after seeing the conditions at commercial poultry farms. Here, hens roam freely on 8 acres of green pasture, fed organic grain and kitchen scraps. They also maintain a small herd of Gir cows for A2 milk. Every egg and every drop of milk comes from happy, healthy animals.",
        emoji: "🐓",
        established: "2018",
        specialties: ["Free-Range Eggs", "A2 Milk", "Artisan Butter"],
        certifications: ["Animal Welfare Approved", "India Organic"],
        rating: 4.8,
        distance: "45 km",
        products: [
            { name: "Free-Range Eggs", emoji: "🥚", season: "Year-round", available: true, price: 85, unit: "6 pcs" },
            { name: "A2 Cow Milk", emoji: "🥛", season: "Year-round", available: true, price: 70, unit: "500ml" },
            { name: "Artisan Butter", emoji: "🧈", season: "Year-round", available: true, price: 120, unit: "200g" },
            { name: "Fresh Paneer", emoji: "🧀", season: "Year-round", available: true, price: 150, unit: "250g" },
            { name: "Desi Ghee", emoji: "🫙", season: "Year-round", available: true, price: 350, unit: "500ml" },
            { name: "Curd (Dahi)", emoji: "🥣", season: "Year-round", available: true, price: 50, unit: "400g" },
        ],
    },
    {
        id: "farm-5",
        name: "Spice Route Heritage Farm",
        location: "Kolhapur, Maharashtra",
        state: "Maharashtra",
        description: "A heritage spice farm preserving ancient Kolhapuri spice traditions with modern sustainable practices.",
        story: "The Deshmukh family has been growing spices in Kolhapur for four generations. Their farm is a living museum of Indian spice heritage — from fiery Kolhapuri chillies to fragrant cumin and coriander. They sun-dry and hand-grind every spice, preserving the traditional methods that give Kolhapuri cuisine its legendary punch.",
        emoji: "🌶️",
        established: "1985",
        specialties: ["Spices", "Chilli Varieties", "Condiments"],
        certifications: ["FSSAI Certified", "Heritage Farm Status"],
        rating: 4.9,
        distance: "60 km",
        products: [
            { name: "Kolhapuri Chillies", emoji: "🌶️", season: "Sep – Feb", available: true, price: 40, unit: "100g" },
            { name: "Fresh Coriander Seeds", emoji: "🌿", season: "Feb – Apr", available: true, price: 35, unit: "100g" },
            { name: "Cumin (Jeera)", emoji: "🟤", season: "Mar – May", available: true, price: 60, unit: "100g" },
            { name: "Turmeric Powder", emoji: "🟡", season: "Year-round", available: true, price: 55, unit: "200g" },
            { name: "Mustard Seeds", emoji: "🟡", season: "Feb – Apr", available: true, price: 30, unit: "100g" },
            { name: "Kolhapuri Masala", emoji: "🫙", season: "Year-round", available: true, price: 95, unit: "200g" },
        ],
    },
    {
        id: "farm-6",
        name: "Root & Earth Naturals",
        location: "Nagpur, Maharashtra",
        state: "Maharashtra",
        description: "An innovative farm combining permaculture principles with traditional Vidarbha farming wisdom.",
        story: "Root & Earth was founded by two agricultural engineers who wanted to prove that sustainable farming could be economically viable. On their 40-acre permaculture farm near Nagpur, fruit trees, root vegetables, and ground cover grow in symbiotic layers. Their Nagpur oranges have won state awards, and their compost is sought after by farmers across Vidarbha.",
        emoji: "🍊",
        established: "2012",
        specialties: ["Citrus Fruits", "Root Vegetables", "Seasonal Fruits"],
        certifications: ["Permaculture Design Certificate", "India Organic"],
        rating: 4.6,
        distance: "28 km",
        products: [
            { name: "Nagpur Oranges", emoji: "🍊", season: "Nov – Mar", available: true, price: 80, unit: "kg" },
            { name: "Sweet Lime (Mosambi)", emoji: "🍋", season: "Year-round", available: true, price: 60, unit: "kg" },
            { name: "Baby Potatoes", emoji: "🥔", season: "Year-round", available: true, price: 40, unit: "500g" },
            { name: "Beetroot", emoji: "🟣", season: "Oct – Mar", available: true, price: 35, unit: "500g" },
            { name: "Papaya", emoji: "🍈", season: "Year-round", available: true, price: 45, unit: "piece" },
            { name: "Guava", emoji: "🍐", season: "Nov – Mar", available: true, price: 50, unit: "500g" },
        ],
    },
];

export const categories = [
    "All",
    "Leafy Greens",
    "Vegetables",
    "Root Vegetables",
    "Herbs",
    "Spices",
    "Dairy & Eggs",
];
