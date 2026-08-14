import { ServiceItem, PortfolioItem, TestimonialItem, ProcessStep } from './types';

export const BUSINESS_INFO = {
  name: "Sunrise Photobook Production",
  tagline: "Your Memories Deserve More Than a Photograph.",
  subtagline: "Premium photobooks, wedding albums and fine-art printing crafted in Jaipur.",
  rating: 4.5,
  reviewCount: 32,
  phone: "+91 99826 29655",
  phoneRaw: "+919982629655",
  whatsapp: "+91 99826 29655",
  whatsappLink: "https://wa.me/919982629655?text=Hi%20Sunrise%20Photobook%20Production%2C%20I'm%20interested%20in%20your%20photobook%2Falbum%20services.%20I'd%20like%20to%20discuss%20my%20requirement.",
  email: "sunrisephotobookjaipur@gmail.com",
  address: "Plot No. 11-12 A, Sharma Colony Ext, Nandpuri Main Rd, Sodala, Jaipur, Rajasthan 302006",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sunrise%20Photobook%20Production&query_place_id=ChIJZx1wYaq1bTkR2o7VqkpWpRI",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.204598921852!2d75.78112677598816!3d26.894639876657967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db5aa61701d67%3A0x12a5564aaad58eda!2sSunrise%20Photobook%20Production!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin",
  city: "Jaipur",
  state: "Rajasthan",
  pincode: "302006",
  hours: "Mon – Sat: 10:00 AM – 8:00 PM | Sun: By Appointment",
  experienceYears: "14+",
  albumsDelivered: "25,000+",
  photographerPartners: "850+"
};

export const SERVICES: ServiceItem[] = [
  {
    id: "wedding-albums",
    title: "Wedding Albums",
    subtitle: "Royal Heirloom Edition",
    description: "Handcrafted luxury wedding albums designed to preserve every emotion, regal attire detail, and timeless ritual of Indian celebrations with seamless 180° layflat panoramic spreads.",
    features: [
      "100% Layflat Flushmount Seamless Binding",
      "24K Gold & Rose Gold Foil Hot Stamping",
      "Italian Velvet, Genuine Leather & Acrylic Covers",
      "Anti-Fingerprint Archival UV Matte / Velvet Coating"
    ],
    specs: {
      paper: "Fuji Silk HD / Hahnemühle Archival Cotton",
      cover: "Italian Leather / Acrylic Crystal Glass / Velvet",
      sizes: "12×18, 12×15, 12×12, 10×14 inches",
      delivery: "Express Production & White Glove Packaging"
    },
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=85",
    badge: "Most Requested",
    popular: true
  },
  {
    id: "custom-photobooks",
    title: "Custom Photobooks",
    subtitle: "Tailored Storytelling",
    description: "Personalized photobooks designed around your curated photographs with editorial typography, custom page layouts, and bespoke handcrafted slipcases.",
    features: [
      "Bespoke Typography & Modern Editorial Spreads",
      "Premium European Natural Linen Fabrics",
      "High-Density Thick Page Rigid Core",
      "Custom Embossed Names & Date Calligraphy"
    ],
    specs: {
      paper: "Archival Pearl 260 GSM / Fine Art Matte",
      cover: "Belgian Linen / Japanese Buckram / Matte Hardcover",
      sizes: "10×10, 11×14, 12×12, 8×11 inches",
      delivery: "4–6 Working Days"
    },
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=85",
    badge: "Bespoke"
  },
  {
    id: "photo-printing",
    title: "Premium Photo Printing",
    subtitle: "Fine-Art Master Prints",
    description: "Gallery-grade large format printing utilizing 12-color ultra-wide pigment ink sets for breathtaking color fidelity, micro-contrast, and lifelong color stability.",
    features: [
      "Ultra-High Gamut 12-Color HDR Pigment System",
      "Certified Archival Print Longevity (100+ Years)",
      "Strict Color Calibration & ICC Profile Matching",
      "Custom Mounts: Acrylic, Canvas, Gallery Wood"
    ],
    specs: {
      paper: "Metallic Pearl / Baryta / Cotton Rag 310 GSM",
      cover: "Museum Mount / Beveled Mat Framing Available",
      sizes: "From 6×8 to 40×60 inches Custom Large Format",
      delivery: "Same Day / Next Day in Jaipur"
    },
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85",
    badge: "Lab Precision"
  },
  {
    id: "luxury-album-production",
    title: "Luxury Album Production",
    subtitle: "The Masterpiece Collection",
    description: "Exclusive collector-tier album production combining beveled acrylic crystal covers, genuine top-grain leather, hand-buffed gilded edges, and handcrafted wooden presentation chests.",
    features: [
      "Diamond-Polished Crystal Acrylic Faceplates",
      "Hand-Gilded Metallic Gold / Copper Edges",
      "Custom Laser Engraving on Exotic Wood Boxes",
      "Double-Reinforced Spine Ribs & Silk Headbands"
    ],
    specs: {
      paper: "Ultra HD Deep Luster with Rigid Phenolic Core",
      cover: "Full Grain Tuscan Leather + Diamond Acrylic",
      sizes: "12×18, 12×24 (Open), 14×20 Giant Masterpiece",
      delivery: "7–10 Days Handcrafted Production"
    },
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=85",
    badge: "Ultra Luxury",
    popular: true
  },
  {
    id: "photographer-albums",
    title: "Professional Photography Albums",
    subtitle: "B2B Partner Lab Services",
    description: "Dedicated production tier for wedding photographers, cinematographers, and luxury studios across India with priority turnaround, digital soft-proofing, and custom branding.",
    features: [
      "Wholesale Studio Tier Pricing & Credit Terms",
      "Free Digital Soft Proofing & Color Pre-Check",
      "Your Studio Logo Blind Debossed on Every Album",
      "Unbranded Drop-Shipping Directly to Your Clients"
    ],
    specs: {
      paper: "All Premium Lab Stocks + Swatch Kit Provided",
      cover: "Custom Studio Swatches & Bespoke Finishes",
      sizes: "Standard & Custom Pro Studio Formats",
      delivery: "Priority Expedited Queue"
    },
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85",
    badge: "For Studios & Pros"
  },
  {
    id: "memory-books",
    title: "Custom Memory Books",
    subtitle: "Pre-Wedding & Milestones",
    description: "Contemporary keepsake books curated for pre-wedding romantic shoots, maternity milestones, newborn arrivals, anniversary milestones, and luxury travel archives.",
    features: [
      "Lightweight Flexible Layflat or Hardcover",
      "Modern Minimalist Grid Typography",
      "Foil Stamped Title & Silk Bookmark Ribbons",
      "Velvet-Touch Laminated Slipcase Included"
    ],
    specs: {
      paper: "Smooth Silk 220 GSM / Velvet Touch Matte",
      cover: "Pastel Linen / Suede / Custom Matte Print",
      sizes: "8×8, 8×12, 10×10, 10×14 inches",
      delivery: "4–5 Working Days"
    },
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=85",
    badge: "Keepsake"
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "royal-udaipur-wedding",
    title: "The Royal Udaipur Palace Wedding",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
    aspect: "landscape",
    details: {
      albumType: "Imperial Acrylic Crystal Flushmount",
      size: "12 × 18 Inches (Spans 12 × 36 Open)",
      paperType: "HD Silk Luster 300 GSM Layflat",
      coverFinish: "Diamond Polished Acrylic with Emerald Velvet Spine",
      pageCount: "80 Heavyweight Spreads",
      location: "City Palace, Udaipur"
    },
    description: "An opulent royal wedding album capturing grand fireworks, palace courtyards, and intricate bridal embroidery with ultra-sharp tonal richness and 24K gold foiled spine."
  },
  {
    id: "jaipur-heritage-bride",
    title: "Jaipur Heritage Bridal Chronicle",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
    aspect: "portrait",
    details: {
      albumType: "Tuscan Leather Bound Heirloom",
      size: "12 × 15 Inches",
      paperType: "Hahnemühle Photo Rag Archival Matte",
      coverFinish: "Cognac Tan Italian Top-Grain Leather with Blind Debossing",
      pageCount: "60 Spreads",
      location: "Samode Palace, Jaipur"
    },
    description: "Preserving the emotional bridal moments and heritage jewelry with subtle shadow detail and velvety matte texture that invites touch."
  },
  {
    id: "jaisalmer-pre-wedding",
    title: "Golden Hour Sand Dunes Romance",
    category: "Pre-Wedding",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
    aspect: "landscape",
    details: {
      albumType: "Contemporary Panoramic Photobook",
      size: "10 × 14 Inches",
      paperType: "Metallic Luster Pearlescent",
      coverFinish: "Sand Dune Beige Natural Belgian Linen",
      pageCount: "44 Spreads",
      location: "Sam Dunes, Jaisalmer"
    },
    description: "Rich sunset hues and dynamic desert sweeps printed on metallic pearlescent paper that captures the golden hour glow naturally."
  },
  {
    id: "royal-emerald-lehenga",
    title: "Regal Indian Sangeet & Reception",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
    aspect: "portrait",
    details: {
      albumType: "Gold Gilded Royal Grand Album",
      size: "12 × 18 Inches",
      paperType: "Deep Velvet Layflat HD",
      coverFinish: "Royal Emerald Velvet with Gold Metal Crest Plate",
      pageCount: "100 Spreads",
      location: "Rambagh Palace, Jaipur"
    },
    description: "Showcasing high-energy celebration, multi-light dance performances, and traditional jewelry in rich, deep blacks and vivid colors."
  },
  {
    id: "editorial-fashion-editorial",
    title: "Couture Haute Lookbook",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
    aspect: "portrait",
    details: {
      albumType: "Hardbound Editorial Studio Book",
      size: "11 × 14 Inches",
      paperType: "Baryta Silk 310 GSM Fine Art",
      coverFinish: "Monochrome Matte Hardcover with Japanese Ribbon",
      pageCount: "50 Spreads",
      location: "Studio Production, Jaipur"
    },
    description: "Strict color-matched lookbook for high-end fashion designers, displaying pure fabric textures and accurate embroidery tones."
  },
  {
    id: "multigeneration-family-legacy",
    title: "The Rajput Family Heritage Album",
    category: "Family",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=85",
    aspect: "landscape",
    details: {
      albumType: "Wooden Heirloom Chest + Leather Album",
      size: "12 × 15 Inches",
      paperType: "Archival Luster with Anti-Scratch Lamination",
      coverFinish: "Vintage Distressed Brown Leather with Brass Corner Accents",
      pageCount: "70 Spreads",
      location: "Jaipur, Rajasthan"
    },
    description: "A three-generation legacy family chronicle housed inside a custom engraved teakwood presentation case with magnetic lock."
  },
  {
    id: "luxury-kashmir-travel",
    title: "Whispers of the Himalayas",
    category: "Travel",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    aspect: "landscape",
    details: {
      albumType: "Minimalist Art Photobook",
      size: "10 × 10 Inches Square",
      paperType: "Fine Art Cotton Smooth 280 GSM",
      coverFinish: "Ocean Teal Natural Woven Linen with White Foil Title",
      pageCount: "40 Spreads",
      location: "Kashmir & Ladakh Expedition"
    },
    description: "Serene landscapes, misty valleys, and quiet portraits captured in soft natural gradients and pristine white borders."
  },
  {
    id: "custom-silver-anniversary",
    title: "Silver Jubilee 25-Year Celebration",
    category: "Custom Albums",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85",
    aspect: "portrait",
    details: {
      albumType: "Custom Silver Foil Debossed Keepsake",
      size: "10 × 12 Inches",
      paperType: "Ultra-White HD Gloss Finish",
      coverFinish: "Midnight Black Brushed Silk with Sterling Silver Monogram",
      pageCount: "50 Spreads",
      location: "Jaipur, Rajasthan"
    },
    description: "A heartfelt compilation of 25 years of memories from vintage restored 35mm film scans to modern 4K digital portraits."
  }
];

export const ALBUM_PARTS_SHOWCASE = [
  {
    id: "cover",
    title: "Bespoke Luxury Covers",
    subtitle: "First Touch Of Elegance",
    tag: "Exotic Materials",
    description: "From Italian full-grain leather and rich jewel-toned velvets to diamond-cut crystal acrylic faceplates, every album cover is precision-crafted and hand-assembled.",
    specs: ["Diamond Acrylic Glass", "Italian Top-Grain Leather", "Royal Velvet & Suede", "Natural European Linen"],
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "layflat",
    title: "180° Seamless Layflat Spreads",
    subtitle: "Zero Image Loss Across The Gutter",
    tag: "Panoramic Immersion",
    description: "Our proprietary flushmount layflat binding allows expansive panoramic photographs to flow uninterrupted across both pages without disappearing into a center gutter crease.",
    specs: ["Continuous Single Sheet Fold", "Zero Center Break", "180° Flat Table Resting", "Reinforced Rigid Core Inserts"],
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "printing",
    title: "Archival 12-Color Pigment Printing",
    subtitle: "Ultra High Definition Depth",
    tag: "100+ Years Fade Proof",
    description: "Printed using world-class wide-gamut photo engines with micro-fine droplet placement. Blacks are pitch-deep, skin tones remain luminous and natural, and gold embroidery shimmers.",
    specs: ["2400 × 1200 DPI Resolution", "Fuji Silk & Hahnemühle Cotton", "Anti-Fingerprint UV Coating", "Museum Color Calibration"],
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "box",
    title: "Heirloom Presentation Boxes",
    subtitle: "Preserved For Generations",
    tag: "Handmade Casework",
    description: "Each masterpiece album is housed in a bespoke custom-fitted presentation box with magnetic closures, satin ribbon lift, and custom laser-engraved brass or wooden plates.",
    specs: ["Solid Teakwood & Velvet Lining", "Concealed Neodymium Magnets", "Custom Foil / Laser Names", "Silk Ejection Ribbon"],
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80"
  }
];

export const WHY_SUNRISE = [
  {
    title: "Premium Archival Quality",
    short: "100+ Year Durability",
    description: "We use only museum-grade archival photo papers and UV-protective coatings that resist humidity, yellowing, and fading across generations.",
    icon: "ShieldCheck"
  },
  {
    title: "Master Attention To Detail",
    short: "Handcrafted Precision",
    description: "Every single page spread undergoes stringent manual color grading, registration check, and hand-buffed edge finishing before dispatch.",
    icon: "Sparkles"
  },
  {
    title: "Custom Crafted For You",
    short: "Bespoke Personalization",
    description: "Choose from over 40+ cover textures, genuine leathers, custom gold/copper foil hot stamping, and personalized laser monograms.",
    icon: "Layers"
  },
  {
    title: "Professional Studio Grade",
    short: "Trusted by 850+ Photographers",
    description: "Rajasthan's leading wedding and commercial photographers rely on our lab for color-accurate consistency and confidential client drop-shipping.",
    icon: "Camera"
  },
  {
    title: "Jaipur-Based Local Expertise",
    short: "Sodala Lab & Studio",
    description: "Visit our physical studio in Sodala, Jaipur to touch sample materials, inspect paper weights, and discuss custom production runs directly.",
    icon: "MapPin"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Share Your Vision",
    shortDesc: "Tell us what you want to create",
    details: "Choose your album dimensions, cover fabric (leather, velvet, acrylic or linen), and share your design preferences via WhatsApp or our studio.",
    timeframe: "Instant Consultation",
    iconName: "MessageSquare"
  },
  {
    number: "02",
    title: "Select & Upload Photos",
    shortDesc: "Choose the photographs that matter most",
    details: "Provide your curated high-resolution photographs via Google Drive, WeTransfer, or a USB drive at our Sodala Jaipur lab.",
    timeframe: "Flexible Timeline",
    iconName: "UploadCloud"
  },
  {
    number: "03",
    title: "Design & Digital Proofing",
    shortDesc: "Our team prepares your photobook layout",
    details: "Our senior album designers craft seamless narrative spreads and share an interactive digital soft proof for your exact review and approval.",
    timeframe: "24–48 Hours",
    iconName: "Layout"
  },
  {
    number: "04",
    title: "Master Lab Production",
    shortDesc: "Every detail is checked before delivery",
    details: "12-color archival printing, rigid core mounting, flushmount binding, cover debossing, and rigorous multi-point quality inspection.",
    timeframe: "3–5 Working Days",
    iconName: "Printer"
  },
  {
    number: "05",
    title: "Your Story, Finished",
    shortDesc: "Receive a physical keepsake made to last",
    details: "Your heirloom album is nestled into its bespoke presentation box and delivered with white-glove packaging in Jaipur or shipped pan-India.",
    timeframe: "Delivered To You",
    iconName: "Gift"
  }
];

export const GOOGLE_REVIEWS_DATA: TestimonialItem[] = [
  {
    id: "rev-1",
    author: "Amit & Priya Sharma",
    role: "Wedding Couple",
    city: "Jaipur, Rajasthan",
    rating: 5,
    date: "Google Verified Review",
    quote: "The quality of our wedding album made by Sunrise Photobook Production is unbelievable. The acrylic glass cover and layflat pages look so royal! Everyone in our family was amazed by the print sharpness and rich colors. Truly the best photo lab in Jaipur.",
    verified: true,
    projectType: "Imperial 12×18 Royal Wedding Album"
  },
  {
    id: "rev-2",
    author: "Vikram Rathore",
    role: "Destination Wedding Photographer",
    city: "Jaipur / Udaipur",
    rating: 5,
    date: "Google Verified Review",
    quote: "As a professional wedding photographer, color accuracy and binding longevity are everything. I have been printing my client albums with Sunrise Photobook in Sodala for over 3 years. Their attention to detail, velvet finishes, and timely delivery are unmatched.",
    verified: true,
    projectType: "B2B Studio Master Series"
  },
  {
    id: "rev-3",
    author: "Deepika Khandelwal",
    role: "Family Keepsake Client",
    city: "Jaipur",
    rating: 5,
    date: "Google Verified Review",
    quote: "Got our 25th anniversary family photobook printed here. The linen cover with gold debossing looks like a luxury European book. The team in Sodala was super cooperative during design revisions. Highly recommended!",
    verified: true,
    projectType: "Bespoke Linen Milestone Book"
  }
];

export const FAQS = [
  {
    q: "What is the turnaround time for a custom wedding album?",
    a: "Standard production takes 4 to 7 working days once you approve the layout design. We also offer express 48-hour priority production for urgent requirements."
  },
  {
    q: "Can I visit your studio in Sodala, Jaipur to see physical album samples?",
    a: "Yes, absolutely! We welcome couples and professional photographers to visit our lab at Plot No. 11-12 A, Sharma Colony Ext, Nandpuri Main Rd, Sodala, Jaipur. You can touch cover materials, see paper textures, and inspect finished albums."
  },
  {
    q: "Do you provide design and layout services if we only have raw photos?",
    a: "Yes, our in-house layout artists create clean, modern editorial spreads from your selected photos. We send you a digital soft proof for approval before going to print."
  },
  {
    q: "What sizes are available for photobooks and albums?",
    a: "Our most popular formats are 12×18, 12×15, 12×12, 10×14, 10×10, and 8×12 inches. We can also produce custom dimensions upon request."
  },
  {
    q: "Do you ship albums outside Jaipur?",
    a: "Yes, we ship across India using reinforced shockproof wooden/foam packaging to ensure your heirloom album arrives in pristine condition."
  },
  {
    q: "Do you offer special pricing for professional photographers and studios?",
    a: "Yes! We have an exclusive B2B partner tier with discounted pricing, sample swatch kits, blind studio debossing, and dedicated account support for working photographers."
  }
];
