// src/service/mockData.js
// Rich English mock dataset for the Ashion Vendor Demo environment

export const INITIAL_CATEGORIES = [
    {
        id: 1,
        name: "Men's Fashion",
        slug: "mens-fashion",
        description: "Modern, tailored menswear collection for business and casual wear",
        is_active: true,
        is_root: true,
        parent: null,
        subcategory_count: 4,
        image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=400&auto=format&fit=crop&q=80",
        meta_title: "Ashion Premium Men's Fashion",
        meta_description: "Authentic men's dress shirts, polos, jeans, and tailored blazers",
        sort_order: 1
    },
    {
        id: 2,
        name: "Women's Fashion",
        slug: "womens-fashion",
        description: "Contemporary dresses, blouses, and refined silhouettes for women",
        is_active: true,
        is_root: true,
        parent: null,
        subcategory_count: 3,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop&q=80",
        meta_title: "Ashion Contemporary Women's Fashion",
        meta_description: "Designer evening dresses, knitwear, and elegant office wear",
        sort_order: 2
    },
    {
        id: 3,
        name: "Luxury Accessories",
        slug: "luxury-accessories",
        description: "Full-grain leather handbags, UV sunglasses, and signature belts",
        is_active: true,
        is_root: true,
        parent: null,
        subcategory_count: 3,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&auto=format&fit=crop&q=80",
        meta_title: "Authentic Luxury Fashion Accessories",
        meta_description: "Leather bags, titanium sunglasses, and handcrafted belts",
        sort_order: 3
    },
    {
        id: 4,
        name: "Shoes & Sneakers",
        slug: "shoes-sneakers",
        description: "Handcrafted Oxford dress shoes and cushioned streetwear sneakers",
        is_active: true,
        is_root: true,
        parent: null,
        subcategory_count: 2,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=80",
        meta_title: "Designer Footwear Collection",
        meta_description: "Premium sneakers, loafers, and leather Oxford shoes",
        sort_order: 4
    },
    // Sub-categories for Men's Fashion (id 1)
    {
        id: 11,
        name: "Men's Dress Shirts",
        slug: "mens-dress-shirts",
        description: "Mulberry silk, Oxford weave, and wrinkle-resistant office shirts",
        is_active: true,
        is_root: false,
        parent: 1,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&auto=format&fit=crop&q=80",
        sort_order: 1
    },
    {
        id: 12,
        name: "Men's T-Shirts & Polos",
        slug: "mens-tshirts-polos",
        description: "Breathable Pima cotton essentials in classic regular fit",
        is_active: true,
        is_root: false,
        parent: 1,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80",
        sort_order: 2
    },
    {
        id: 13,
        name: "Men's Jeans & Chinos",
        slug: "mens-jeans-chinos",
        description: "Tailored slim-fit denim and stretch chinos for everyday comfort",
        is_active: true,
        is_root: false,
        parent: 1,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&auto=format&fit=crop&q=80",
        sort_order: 3
    },
    {
        id: 14,
        name: "Jackets & Blazers",
        slug: "jackets-blazers",
        description: "Italian-cut structured blazers and sophisticated overcoats",
        is_active: true,
        is_root: false,
        parent: 1,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&auto=format&fit=crop&q=80",
        sort_order: 4
    },
    // Sub-categories for Women's Fashion (id 2)
    {
        id: 21,
        name: "Evening Gowns & Dresses",
        slug: "evening-gowns-dresses",
        description: "A-line silhouettes, velvet gowns, and statement occasion dresses",
        is_active: true,
        is_root: false,
        parent: 2,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&auto=format&fit=crop&q=80",
        sort_order: 1
    },
    {
        id: 22,
        name: "Women's Knitwear & Tops",
        slug: "womens-knitwear-tops",
        description: "Cashmere sweaters, silk blouses, and runway-inspired tops",
        is_active: true,
        is_root: false,
        parent: 2,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&auto=format&fit=crop&q=80",
        sort_order: 2
    },
    {
        id: 23,
        name: "Skirts & Tailored Trousers",
        slug: "skirts-tailored-trousers",
        description: "Refined pleats for the office and effortless weekend styling",
        is_active: true,
        is_root: false,
        parent: 2,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&auto=format&fit=crop&q=80",
        sort_order: 3
    },
    // Sub-categories for Luxury Accessories (id 3)
    {
        id: 31,
        name: "Genuine Leather Handbags",
        slug: "genuine-leather-handbags",
        description: "100% full-grain Italian leather with meticulous hand stitching",
        is_active: true,
        is_root: false,
        parent: 3,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&auto=format&fit=crop&q=80",
        sort_order: 1
    },
    {
        id: 32,
        name: "UV Protection Sunglasses",
        slug: "uv-protection-sunglasses",
        description: "Ultra-light titanium frames paired with polarized UV400 lenses",
        is_active: true,
        is_root: false,
        parent: 3,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&auto=format&fit=crop&q=80",
        sort_order: 2
    },
    {
        id: 33,
        name: "Leather Belts & Wallets",
        slug: "leather-belts-wallets",
        description: "Corrosion-resistant brushed buckles and minimalist leather goods",
        is_active: true,
        is_root: false,
        parent: 3,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&auto=format&fit=crop&q=80",
        sort_order: 3
    },
    // Sub-categories for Shoes & Sneakers (id 4)
    {
        id: 41,
        name: "Streetwear Sneakers",
        slug: "streetwear-sneakers",
        description: "Responsive cushioned soles and retro-inspired colorways",
        is_active: true,
        is_root: false,
        parent: 4,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400&auto=format&fit=crop&q=80",
        sort_order: 1
    },
    {
        id: 42,
        name: "Oxford & Loafer Shoes",
        slug: "oxford-loafer-shoes",
        description: "Goodyear-welted Derbies, Oxfords, and timeless leather loafers",
        is_active: true,
        is_root: false,
        parent: 4,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&auto=format&fit=crop&q=80",
        sort_order: 2
    }
];

export const INITIAL_BRANDS = [
    {
        id: 1,
        brand_name: "Ashion Signature",
        brand_logo: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=200&auto=format&fit=crop&q=80",
        brand_description: "Ashion's flagship private label showcasing minimalist luxury and refined craftsmanship.",
        website: "https://ashion-vendor.onrender.com"
    },
    {
        id: 2,
        brand_name: "Zara Haute",
        brand_logo: "https://images.unsplash.com/photo-1544441893-675973e31985?w=200&auto=format&fit=crop&q=80",
        brand_description: "European runway-inspired apparel crafted for bold contemporary silhouettes.",
        website: "https://www.zara.com"
    },
    {
        id: 3,
        brand_name: "Uniqlo LifeWear",
        brand_logo: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=200&auto=format&fit=crop&q=80",
        brand_description: "Thoughtfully designed, high-quality everyday essentials built for lasting comfort.",
        website: "https://www.uniqlo.com"
    },
    {
        id: 4,
        brand_name: "Gucci Exclusive",
        brand_logo: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&auto=format&fit=crop&q=80",
        brand_description: "Iconic Italian heritage fashion house renowned for artisanal leather goods and eyewear.",
        website: "https://www.gucci.com"
    },
    {
        id: 5,
        brand_name: "Nike Sportswear",
        brand_logo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&auto=format&fit=crop&q=80",
        brand_description: "Athletic innovation and streetwear staples engineered for dynamic everyday movement.",
        website: "https://www.nike.com"
    },
    {
        id: 6,
        brand_name: "Everlane Studio",
        brand_logo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=200&auto=format&fit=crop&q=80",
        brand_description: "Ethically crafted modern tailoring and selvedge denim made for long-term wear.",
        website: "https://www.everlane.com"
    }
];

export const INITIAL_STOCKS = [
    {
        id: 1,
        name: "East Coast Main Warehouse (New York)",
        description: "Primary logistics distribution center storing over 20,000 Ashion fashion SKUs",
        location: "500 Commerce Drive, Long Island City, New York, NY 11101"
    },
    {
        id: 2,
        name: "West Coast Distribution Center (Los Angeles)",
        description: "Regional fulfillment hub serving express deliveries across California and the Pacific Coast",
        location: "2400 Alameda Corridor, Los Angeles, CA 90012"
    },
    {
        id: 3,
        name: "Fifth Avenue Flagship Stockroom",
        description: "In-store boutique inventory supporting same-day 2-hour Manhattan courier dispatch",
        location: "Lower Level B1, 712 Fifth Avenue, Midtown, New York, NY 10001"
    },
    {
        id: 4,
        name: "Midwest Logistics Hub (Chicago)",
        description: "Central transit facility supporting fast ground shipping across the Midwest",
        location: "1850 West Fulton Market, Chicago, IL 60601"
    }
];

export const INITIAL_PRODUCTS = [
    {
        id: 1,
        name: "Ashion Silk Classic Dress Shirt",
        slug: "ashion-silk-classic-dress-shirt",
        category: 11,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 85,
        original_price: 110,
        stock: 120,
        status: "ACTIVE",
        is_featured: true,
        description: "Soft, breathable mulberry silk blend with a wrinkle-resistant finish. Ideal for executive offices and formal evening events.",
        images: [
            { id: 101, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=80" },
            { id: 102, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "M, L, XL",
        colors: "WHITE, NAVY BLUE",
        sku: "ASH-SHIRT-001",
        stock_variants: [
            { id: 1, variant_id: 1, variant_name: "M - WHITE", size: "M", color: "WHITE", quantity: 40, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 2, variant_id: 2, variant_name: "L - WHITE", size: "L", color: "WHITE", quantity: 50, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 3, variant_id: 3, variant_name: "XL - NAVY BLUE", size: "XL", color: "NAVY BLUE", quantity: 30, stock: { id: 2, name: "West Coast Distribution Center (Los Angeles)" } }
        ],
        created_at: "2026-09-10T08:30:00Z"
    },
    {
        id: 2,
        name: "Pima Cotton Regular Fit Polo",
        slug: "pima-cotton-regular-fit-polo",
        category: 12,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 55,
        original_price: 72,
        stock: 210,
        status: "ACTIVE",
        is_featured: true,
        description: "Ultra-soft Peruvian Pima cotton with superior breathability and a structured knit collar that holds its shape.",
        images: [
            { id: 201, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "M, L, XL",
        colors: "BLACK, OLIVE GREEN, HEATHER GRAY",
        sku: "ASH-POLO-002",
        stock_variants: [
            { id: 4, variant_id: 4, variant_name: "M - BLACK", size: "M", color: "BLACK", quantity: 70, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 5, variant_id: 5, variant_name: "L - OLIVE GREEN", size: "L", color: "OLIVE GREEN", quantity: 80, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 6, variant_id: 6, variant_name: "XL - HEATHER GRAY", size: "XL", color: "HEATHER GRAY", quantity: 60, stock: { id: 3, name: "Fifth Avenue Flagship Stockroom" } }
        ],
        created_at: "2026-09-12T10:15:00Z"
    },
    {
        id: 3,
        name: "Ruby Velvet Mermaid Evening Gown",
        slug: "ruby-velvet-mermaid-evening-gown",
        category: 21,
        brand: 2,
        brand_name: "Zara Haute",
        price: 240,
        original_price: 295,
        stock: 45,
        status: "ACTIVE",
        is_featured: true,
        description: "Plush silk-velvet evening gown with hand-sewn bead accents designed for red-carpet galas and formal celebrations.",
        images: [
            { id: 301, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "S, M",
        colors: "RUBY RED",
        sku: "ZARA-DRESS-003",
        stock_variants: [
            { id: 7, variant_id: 7, variant_name: "S - RUBY RED", size: "S", color: "RUBY RED", quantity: 20, stock: { id: 3, name: "Fifth Avenue Flagship Stockroom" } },
            { id: 8, variant_id: 8, variant_name: "M - RUBY RED", size: "M", color: "RUBY RED", quantity: 25, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } }
        ],
        created_at: "2026-09-15T14:20:00Z"
    },
    {
        id: 4,
        name: "Italian Slim-Fit Tailored Blazer",
        slug: "italian-slim-fit-tailored-blazer",
        category: 14,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 195,
        original_price: 250,
        stock: 65,
        status: "ACTIVE",
        is_featured: true,
        description: "Precision Italian tailoring with a smooth silk lining and crisp lapel silhouette for effortless sophistication.",
        images: [
            { id: 401, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "48, 50",
        colors: "NAVY BLUE, CHARCOAL GRAY",
        sku: "ASH-BLAZER-004",
        stock_variants: [
            { id: 9, variant_id: 9, variant_name: "48 - NAVY BLUE", size: "48", color: "NAVY BLUE", quantity: 30, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 10, variant_id: 10, variant_name: "50 - CHARCOAL GRAY", size: "50", color: "CHARCOAL GRAY", quantity: 35, stock: { id: 2, name: "West Coast Distribution Center (Los Angeles)" } }
        ],
        created_at: "2026-09-18T09:00:00Z"
    },
    {
        id: 5,
        name: "Full-Grain Leather Crossbody Bag",
        slug: "full-grain-leather-crossbody-bag",
        category: 31,
        brand: 4,
        brand_name: "Gucci Exclusive",
        price: 320,
        original_price: 390,
        stock: 35,
        status: "ACTIVE",
        is_featured: true,
        description: "Crafted from 100% imported Italian full-grain leather with tarnish-resistant gold-plated hardware.",
        images: [
            { id: 501, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "ONE SIZE",
        colors: "COGNAC BROWN, BLACK",
        sku: "GUCCI-BAG-005",
        stock_variants: [
            { id: 11, variant_id: 11, variant_name: "ONE SIZE - COGNAC BROWN", size: "ONE SIZE", color: "COGNAC BROWN", quantity: 20, stock: { id: 3, name: "Fifth Avenue Flagship Stockroom" } },
            { id: 12, variant_id: 12, variant_name: "ONE SIZE - BLACK", size: "ONE SIZE", color: "BLACK", quantity: 15, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } }
        ],
        created_at: "2026-09-20T11:45:00Z"
    },
    {
        id: 6,
        name: "Retro Streetwear Sneaker V2",
        slug: "retro-streetwear-sneaker-v2",
        category: 41,
        brand: 5,
        brand_name: "Nike Sportswear",
        price: 145,
        original_price: 180,
        stock: 95,
        status: "ACTIVE",
        is_featured: false,
        description: "Air-cushioned midsole engineered for all-day impact protection with an iconic vintage white-and-crimson colorway.",
        images: [
            { id: 601, image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "40, 41, 42",
        colors: "WHITE / RED",
        sku: "NIKE-SNK-006",
        stock_variants: [
            { id: 13, variant_id: 13, variant_name: "40 - WHITE / RED", size: "40", color: "WHITE / RED", quantity: 30, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 14, variant_id: 14, variant_name: "41 - WHITE / RED", size: "41", color: "WHITE / RED", quantity: 35, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 15, variant_id: 15, variant_name: "42 - WHITE / RED", size: "42", color: "WHITE / RED", quantity: 30, stock: { id: 4, name: "Midwest Logistics Hub (Chicago)" } }
        ],
        created_at: "2026-09-22T16:10:00Z"
    },
    {
        id: 7,
        name: "Selvedge Raw Denim Jeans",
        slug: "selvedge-raw-denim-jeans",
        category: 13,
        brand: 6,
        brand_name: "Everlane Studio",
        price: 98,
        original_price: 125,
        stock: 80,
        status: "ACTIVE",
        is_featured: false,
        description: "Shuttle-loom selvedge denim built for exceptional durability and natural indigo fading over time.",
        images: [
            { id: 701, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "30, 31, 32",
        colors: "DEEP INDIGO",
        sku: "EVERLANE-JNS-007",
        stock_variants: [
            { id: 16, variant_id: 16, variant_name: "30 - DEEP INDIGO", size: "30", color: "DEEP INDIGO", quantity: 25, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 17, variant_id: 17, variant_name: "31 - DEEP INDIGO", size: "31", color: "DEEP INDIGO", quantity: 30, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 18, variant_id: 18, variant_name: "32 - DEEP INDIGO", size: "32", color: "DEEP INDIGO", quantity: 25, stock: { id: 2, name: "West Coast Distribution Center (Los Angeles)" } }
        ],
        created_at: "2026-09-25T13:30:00Z"
    },
    {
        id: 8,
        name: "Titanium Cat-Eye UV400 Sunglasses",
        slug: "titanium-cat-eye-uv400-sunglasses",
        category: 32,
        brand: 4,
        brand_name: "Gucci Exclusive",
        price: 115,
        original_price: 155,
        stock: 50,
        status: "ACTIVE",
        is_featured: false,
        description: "European-standard UV400 polarized lenses housed in featherlight titanium alloy frames for all-day comfort.",
        images: [
            { id: 801, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "STANDARD",
        colors: "GOLD, SILVER",
        sku: "GUCCI-SUN-008",
        stock_variants: [
            { id: 19, variant_id: 19, variant_name: "STANDARD - GOLD", size: "STANDARD", color: "GOLD", quantity: 25, stock: { id: 3, name: "Fifth Avenue Flagship Stockroom" } },
            { id: 20, variant_id: 20, variant_name: "STANDARD - SILVER", size: "STANDARD", color: "SILVER", quantity: 25, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } }
        ],
        created_at: "2026-09-28T15:00:00Z"
    },
    {
        id: 9,
        name: "Goodyear-Welted Leather Oxford Shoes",
        slug: "goodyear-welted-leather-oxford-shoes",
        category: 42,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 210,
        original_price: 265,
        stock: 40,
        status: "ACTIVE",
        is_featured: false,
        description: "Handcrafted using classic Goodyear welted construction with supple calfskin uppers and breathable leather soles.",
        images: [
            { id: 901, image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "40, 41, 42",
        colors: "DARK BROWN",
        sku: "ASH-OXF-009",
        stock_variants: [
            { id: 21, variant_id: 21, variant_name: "40 - DARK BROWN", size: "40", color: "DARK BROWN", quantity: 15, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 22, variant_id: 22, variant_name: "41 - DARK BROWN", size: "41", color: "DARK BROWN", quantity: 15, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 23, variant_id: 23, variant_name: "42 - DARK BROWN", size: "42", color: "DARK BROWN", quantity: 10, stock: { id: 3, name: "Fifth Avenue Flagship Stockroom" } }
        ],
        created_at: "2026-10-01T09:40:00Z"
    },
    {
        id: 10,
        name: "Pure Cashmere Turtleneck Sweater",
        slug: "pure-cashmere-turtleneck-sweater",
        category: 22,
        brand: 3,
        brand_name: "Uniqlo LifeWear",
        price: 110,
        original_price: 145,
        stock: 90,
        status: "ACTIVE",
        is_featured: true,
        description: "100% Grade-A cashmere yarn delivering lightweight warmth and an exceptionally soft, non-itch hand feel.",
        images: [
            { id: 1001, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "S, M, L",
        colors: "CREAM BEIGE, PASTEL PINK",
        sku: "UNIQLO-KNT-010",
        stock_variants: [
            { id: 24, variant_id: 24, variant_name: "S - CREAM BEIGE", size: "S", color: "CREAM BEIGE", quantity: 30, stock: { id: 2, name: "West Coast Distribution Center (Los Angeles)" } },
            { id: 25, variant_id: 25, variant_name: "M - CREAM BEIGE", size: "M", color: "CREAM BEIGE", quantity: 35, stock: { id: 2, name: "West Coast Distribution Center (Los Angeles)" } },
            { id: 26, variant_id: 26, variant_name: "L - PASTEL PINK", size: "L", color: "PASTEL PINK", quantity: 25, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } }
        ],
        created_at: "2026-10-03T11:20:00Z"
    },
    {
        id: 11,
        name: "Pleated Midi A-Line Skirt",
        slug: "pleated-midi-a-line-skirt",
        category: 23,
        brand: 2,
        brand_name: "Zara Haute",
        price: 75,
        original_price: 95,
        stock: 75,
        status: "ACTIVE",
        is_featured: false,
        description: "Crisp accordion pleats engineered to hold shape after washing, finished with a comfortable hidden elastic waistband.",
        images: [
            { id: 1101, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "S, M, L",
        colors: "BLACK, MINT GREEN, WARM TAUPE",
        sku: "ZARA-SKT-011",
        stock_variants: [
            { id: 27, variant_id: 27, variant_name: "S - BLACK", size: "S", color: "BLACK", quantity: 25, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 28, variant_id: 28, variant_name: "M - MINT GREEN", size: "M", color: "MINT GREEN", quantity: 30, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 29, variant_id: 29, variant_name: "L - WARM TAUPE", size: "L", color: "WARM TAUPE", quantity: 20, stock: { id: 3, name: "Fifth Avenue Flagship Stockroom" } }
        ],
        created_at: "2026-10-05T14:15:00Z"
    },
    {
        id: 12,
        name: "Automatic Ratchet Leather Belt",
        slug: "automatic-ratchet-leather-belt",
        category: 33,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 48,
        original_price: 65,
        stock: 140,
        status: "ACTIVE",
        is_featured: false,
        description: "Scratch-resistant alloy slide buckle paired with double-layer calfskin leather backed by a 2-year warranty.",
        images: [
            { id: 1201, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "120CM",
        colors: "MATTE BLACK, ESPRESSO BROWN",
        sku: "ASH-BLT-012",
        stock_variants: [
            { id: 30, variant_id: 30, variant_name: "120CM - MATTE BLACK", size: "120CM", color: "MATTE BLACK", quantity: 80, stock: { id: 1, name: "East Coast Main Warehouse (New York)" } },
            { id: 31, variant_id: 31, variant_name: "120CM - ESPRESSO BROWN", size: "120CM", color: "ESPRESSO BROWN", quantity: 60, stock: { id: 2, name: "West Coast Distribution Center (Los Angeles)" } }
        ],
        created_at: "2026-10-08T16:00:00Z"
    }
];

export const INITIAL_CUSTOMERS = [
    {
        id: 1,
        first_name: "Liam",
        last_name: "Anderson",
        email: "liam.anderson@example.com",
        phone_number: "+1 (212) 555-0142",
        gender: "male",
        date_of_birth: "1994-05-18",
        address: {
            id: 1,
            full_name: "Liam Anderson",
            phone_number: "+1 (212) 555-0142",
            province: "101",
            district: "1011",
            ward: "NY10001",
            street_address: "350 Fifth Avenue, Suite 2400",
            street: "350 Fifth Avenue, Suite 2400, Midtown, New York, NY 10001",
            city: "New York",
            postal_code: "10001",
            country: "United States"
        },
        city: "New York",
        country: "United States",
        total_orders: 8,
        total_spent: 1280,
        created_at: "2026-08-15T09:00:00Z"
    },
    {
        id: 2,
        first_name: "Sophia",
        last_name: "Martinez",
        email: "sophia.martinez@example.com",
        phone_number: "+1 (310) 555-0198",
        gender: "female",
        date_of_birth: "1996-11-24",
        address: {
            id: 2,
            full_name: "Sophia Martinez",
            phone_number: "+1 (310) 555-0198",
            province: "102",
            district: "1021",
            ward: "CA90210",
            street_address: "420 North Rodeo Drive",
            street: "420 North Rodeo Drive, Beverly Hills, CA 90210",
            city: "Los Angeles",
            postal_code: "90210",
            country: "United States"
        },
        city: "Los Angeles",
        country: "United States",
        total_orders: 12,
        total_spent: 2450,
        created_at: "2026-08-18T10:30:00Z"
    },
    {
        id: 3,
        first_name: "Ethan",
        last_name: "Brooks",
        email: "ethan.brooks@example.com",
        phone_number: "+1 (312) 555-0174",
        gender: "male",
        date_of_birth: "1992-03-08",
        address: {
            id: 3,
            full_name: "Ethan Brooks",
            phone_number: "+1 (312) 555-0174",
            province: "103",
            district: "1031",
            ward: "IL60611",
            street_address: "875 North Michigan Avenue",
            street: "875 North Michigan Avenue, Magnificent Mile, Chicago, IL 60611",
            city: "Chicago",
            postal_code: "60611",
            country: "United States"
        },
        city: "Chicago",
        country: "United States",
        total_orders: 5,
        total_spent: 890,
        created_at: "2026-08-20T14:15:00Z"
    },
    {
        id: 4,
        first_name: "Noah",
        last_name: "Carter",
        email: "noah.carter@example.com",
        phone_number: "+1 (512) 555-0163",
        gender: "male",
        date_of_birth: "1990-12-12",
        address: {
            id: 4,
            full_name: "Noah Carter",
            phone_number: "+1 (512) 555-0163",
            province: "104",
            district: "1041",
            ward: "TX78701",
            street_address: "600 Congress Avenue",
            street: "600 Congress Avenue, Downtown Austin, TX 78701",
            city: "Austin",
            postal_code: "78701",
            country: "United States"
        },
        city: "Austin",
        country: "United States",
        total_orders: 3,
        total_spent: 540,
        created_at: "2026-08-25T16:40:00Z"
    },
    {
        id: 5,
        first_name: "Olivia",
        last_name: "Bennett",
        email: "olivia.bennett@example.com",
        phone_number: "+1 (305) 555-0129",
        gender: "female",
        date_of_birth: "1998-07-05",
        address: {
            id: 5,
            full_name: "Olivia Bennett",
            phone_number: "+1 (305) 555-0129",
            province: "105",
            district: "1051",
            ward: "FL33139",
            street_address: "1100 Lincoln Road",
            street: "1100 Lincoln Road, South Beach, Miami, FL 33139",
            city: "Miami",
            postal_code: "33139",
            country: "United States"
        },
        city: "Miami",
        country: "United States",
        total_orders: 7,
        total_spent: 1120,
        created_at: "2026-09-01T08:20:00Z"
    },
    {
        id: 6,
        first_name: "Lucas",
        last_name: "Harper",
        email: "lucas.harper@example.com",
        phone_number: "+1 (206) 555-0185",
        gender: "male",
        date_of_birth: "1995-09-19",
        address: {
            id: 6,
            full_name: "Lucas Harper",
            phone_number: "+1 (206) 555-0185",
            province: "106",
            district: "1061",
            ward: "WA98101",
            street_address: "1420 Fifth Avenue",
            street: "1420 Fifth Avenue, Pike Place, Seattle, WA 98101",
            city: "Seattle",
            postal_code: "98101",
            country: "United States"
        },
        city: "Seattle",
        country: "United States",
        total_orders: 2,
        total_spent: 315,
        created_at: "2026-09-05T11:00:00Z"
    }
];

export const INITIAL_ORDERS = [
    {
        id: 1,
        order_number: "ASH-2026-001",
        customer: 1,
        customer_name: "Liam Anderson",
        subtotal_price: 140,
        shipping_cost: 10,
        discount_amount: 10,
        tax_amount: 14,
        total_price: 154,
        shipping_method: "STANDARD",
        payment_method: "COD",
        payment_status: "PAID",
        status: "DELIVERED",
        note: "Please deliver during business hours and call 15 minutes prior to arrival.",
        shipping_address: "350 Fifth Avenue, Suite 2400, Midtown, New York, NY 10001",
        billing_address: "350 Fifth Avenue, Suite 2400, Midtown, New York, NY 10001",
        items: [
            { id: 1, product: 1, quantity: 1, price: 85, total_price: 85, size: "L", color: "White" },
            { id: 2, product: 2, quantity: 1, price: 55, total_price: 55, size: "L", color: "Olive Green" }
        ],
        created_at: "2026-10-18T09:30:00Z",
        updated_at: "2026-10-20T14:20:00Z"
    },
    {
        id: 2,
        order_number: "ASH-2026-002",
        customer: 2,
        customer_name: "Sophia Martinez",
        subtotal_price: 560,
        shipping_cost: 0,
        discount_amount: 40,
        tax_amount: 56,
        total_price: 576,
        shipping_method: "EXPRESS",
        payment_method: "CREDIT_CARD",
        payment_status: "PAID",
        status: "DELIVERED",
        note: "Please include signature Ashion gift wrapping and ribbon.",
        shipping_address: "420 North Rodeo Drive, Beverly Hills, CA 90210",
        billing_address: "420 North Rodeo Drive, Beverly Hills, CA 90210",
        items: [
            { id: 3, product: 3, quantity: 1, price: 240, total_price: 240, size: "M", color: "Ruby Red" },
            { id: 4, product: 5, quantity: 1, price: 320, total_price: 320, size: "One Size", color: "Cognac Brown" }
        ],
        created_at: "2026-10-19T11:15:00Z",
        updated_at: "2026-10-21T10:00:00Z"
    },
    {
        id: 3,
        order_number: "ASH-2026-003",
        customer: 3,
        customer_name: "Ethan Brooks",
        subtotal_price: 293,
        shipping_cost: 15,
        discount_amount: 20,
        tax_amount: 29.3,
        total_price: 317.3,
        shipping_method: "STANDARD",
        payment_method: "BANK_TRANSFER",
        payment_status: "PAID",
        status: "SHIPPED",
        note: "Wire transfer completed with order reference code attached.",
        shipping_address: "875 North Michigan Avenue, Magnificent Mile, Chicago, IL 60611",
        billing_address: "875 North Michigan Avenue, Magnificent Mile, Chicago, IL 60611",
        items: [
            { id: 5, product: 4, quantity: 1, price: 195, total_price: 195, size: "50", color: "Charcoal Gray" },
            { id: 6, product: 7, quantity: 1, price: 98, total_price: 98, size: "32", color: "Deep Indigo" }
        ],
        created_at: "2026-10-20T14:40:00Z",
        updated_at: "2026-10-21T16:30:00Z"
    },
    {
        id: 4,
        order_number: "ASH-2026-004",
        customer: 4,
        customer_name: "Noah Carter",
        subtotal_price: 145,
        shipping_cost: 10,
        discount_amount: 0,
        tax_amount: 14.5,
        total_price: 169.5,
        shipping_method: "STANDARD",
        payment_method: "COD",
        payment_status: "UNPAID",
        status: "PROCESSING",
        note: "Please double-check EU size 42 inspection before dispatch.",
        shipping_address: "600 Congress Avenue, Downtown Austin, TX 78701",
        billing_address: "600 Congress Avenue, Downtown Austin, TX 78701",
        items: [
            { id: 7, product: 6, quantity: 1, price: 145, total_price: 145, size: "42", color: "White / Red" }
        ],
        created_at: "2026-10-21T08:10:00Z",
        updated_at: "2026-10-21T08:15:00Z"
    },
    {
        id: 5,
        order_number: "ASH-2026-005",
        customer: 5,
        customer_name: "Olivia Bennett",
        subtotal_price: 185,
        shipping_cost: 10,
        discount_amount: 15,
        tax_amount: 18.5,
        total_price: 198.5,
        shipping_method: "STANDARD",
        payment_method: "PAYPAL",
        payment_status: "PAID",
        status: "PROCESSING",
        note: "Leave with building concierge if unavailable by phone.",
        shipping_address: "1100 Lincoln Road, South Beach, Miami, FL 33139",
        billing_address: "1100 Lincoln Road, South Beach, Miami, FL 33139",
        items: [
            { id: 8, product: 10, quantity: 1, price: 110, total_price: 110, size: "S", color: "Cream Beige" },
            { id: 9, product: 11, quantity: 1, price: 75, total_price: 75, size: "M", color: "Mint Green" }
        ],
        created_at: "2026-10-21T15:00:00Z",
        updated_at: "2026-10-21T15:05:00Z"
    },
    {
        id: 6,
        order_number: "ASH-2026-006",
        customer: 6,
        customer_name: "Lucas Harper",
        subtotal_price: 163,
        shipping_cost: 10,
        discount_amount: 0,
        tax_amount: 16.3,
        total_price: 189.3,
        shipping_method: "STANDARD",
        payment_method: "COD",
        payment_status: "UNPAID",
        status: "PENDING",
        note: "Awaiting warehouse stock verification prior to packaging.",
        shipping_address: "1420 Fifth Avenue, Pike Place, Seattle, WA 98101",
        billing_address: "1420 Fifth Avenue, Pike Place, Seattle, WA 98101",
        items: [
            { id: 10, product: 8, quantity: 1, price: 115, total_price: 115, size: "Standard", color: "Gold" },
            { id: 11, product: 12, quantity: 1, price: 48, total_price: 48, size: "120cm", color: "Matte Black" }
        ],
        created_at: "2026-10-22T08:45:00Z",
        updated_at: "2026-10-22T08:45:00Z"
    }
];

export const INITIAL_STORES = [
    {
        id: 1,
        store_name: "Ashion Official Flagship Store",
        store_description: "Our premier luxury flagship boutique offering a five-star shopping experience, limited-edition runway capsules, and private styling consultations.",
        address: JSON.stringify({
            address: "712 Fifth Avenue, Midtown",
            city: "New York",
            state: "New York",
            country: "United States",
            zip_code: "10001"
        }),
        city: "New York",
        state: "New York",
        country: "United States",
        zip_code: "10001",
        policies: "2-year warranty on all genuine leather goods. Complimentary in-store exchanges within 15 days.",
        return_policy: "Full refunds or size exchanges accepted at any showroom within 30 days for manufacturing defects.",
        shipping_policy: "Free 2-hour metro courier delivery on orders over $150. Nationwide shipping within 24-48 hours.",
        total_sales: "$585,000",
        joined_date: "2023-01-10",
        is_verified: true,
        rating: 4.95,
        seller_rating: 4.95,
        phone_number: "+1 (212) 555-9999",
        email: "flagship.store@ashion.com",
        store_logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        store_name: "Ashion Beverly Hills Boutique",
        store_description: "West Coast luxury retail showroom located in the heart of Beverly Hills",
        address: JSON.stringify({
            address: "420 North Rodeo Drive, Suite 200",
            city: "Los Angeles",
            state: "California",
            country: "United States",
            zip_code: "90210"
        }),
        city: "Los Angeles",
        state: "California",
        country: "United States",
        zip_code: "90210",
        policies: "Full Ashion VIP membership privileges and personal styling appointments available.",
        return_policy: "Direct in-store exchanges for style or size within 14 days.",
        shipping_policy: "Supports express courier and COD delivery across the West Coast.",
        total_sales: "$322,000",
        joined_date: "2023-06-15",
        is_verified: true,
        rating: 4.85,
        seller_rating: 4.85,
        phone_number: "+1 (310) 555-8888",
        email: "beverlyhills@ashion.com",
        store_logo: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        store_name: "Ashion Magnificent Mile Showroom",
        store_description: "Leading contemporary fashion destination in downtown Chicago",
        address: "Floor 1, 875 North Michigan Avenue",
        city: "Chicago",
        state: "Illinois",
        country: "United States",
        zip_code: "60611",
        policies: "Unified nationwide pricing and seasonal promotional campaigns.",
        return_policy: "Convenient in-store or mail-in returns within 7 days.",
        shipping_policy: "Fast nationwide express shipping available.",
        total_sales: "$128,000",
        joined_date: "2024-02-20",
        is_verified: true,
        rating: 4.85,
        seller_rating: 4.85,
        phone_number: "+1 (312) 555-6688",
        email: "chicago@ashion.com",
        store_logo: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=300&auto=format&fit=crop&q=80"
    }
];

export const INITIAL_USERS = [
    {
        id: 1,
        username: "admin_demo",
        email: "admin@ashion.com",
        first_name: "Admin",
        last_name: "Ashion",
        phone_number: "+1 (212) 555-0100",
        role: "ADMIN",
        role_display: "ADMIN",
        is_active: true,
        date_of_birth: "1990-01-01",
        gender: "MALE",
        bio: "Chief System Administrator for Ashion Global Fashion Distribution Platform",
        profile_picture: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
        social_links: {
            facebook: "https://facebook.com/ashion",
            twitter: "https://twitter.com/ashion",
            instagram: "https://instagram.com/ashion"
        }
    },
    {
        id: 2,
        username: "sarah_manager",
        email: "sarah.manager@ashion.com",
        first_name: "Sarah",
        last_name: "Johnson",
        phone_number: "+1 (212) 555-0101",
        role: "MANAGER",
        role_display: "MANAGER",
        is_active: true,
        date_of_birth: "1992-06-14",
        gender: "FEMALE",
        bio: "Retail Operations Supervisor & VIP Client Relations Lead",
        profile_picture: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        username: "david_sales",
        email: "david.sales@ashion.com",
        first_name: "David",
        last_name: "Chen",
        phone_number: "+1 (212) 555-0102",
        role: "STAFF",
        role_display: "STAFF",
        is_active: true,
        date_of_birth: "1998-04-20",
        gender: "MALE",
        bio: "Fashion Style Consultant & Client Advisor",
        profile_picture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        username: "michael_warehouse",
        email: "michael.warehouse@ashion.com",
        first_name: "Michael",
        last_name: "Ross",
        phone_number: "+1 (212) 555-0103",
        role: "WAREHOUSE",
        role_display: "WAREHOUSE",
        is_active: true,
        date_of_birth: "1995-10-30",
        gender: "MALE",
        bio: "Warehouse Lead coordinating inventory intake, dispatch, and fulfillment",
        profile_picture: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80"
    }
];

export const INITIAL_ROLES = [
    {
        id: 1,
        name: "ADMIN",
        description: "Full system administrator with unrestricted access to configurations, roles, and data.",
        permissions: ["*"],
        user_count: 1
    },
    {
        id: 2,
        name: "MANAGER",
        description: "Branch manager responsible for order approvals, inventory oversight, and financial reports.",
        permissions: ["dashboard:read", "store:read", "store:update", "product:read", "product:create", "product:update", "order:read", "order:update", "customer:read", "stock:read"],
        user_count: 1
    },
    {
        id: 3,
        name: "STAFF",
        description: "Sales associate handling order creation, order lookups, and customer support.",
        permissions: ["product:read", "order:read", "order:create", "customer:read", "customer:create"],
        user_count: 1
    },
    {
        id: 4,
        name: "WAREHOUSE",
        description: "Warehouse specialist managing stock locations and product variant inventory counts.",
        permissions: ["stock:read", "stock:create", "stock:update", "product:read", "delivery:read"],
        user_count: 1
    }
];

export const INITIAL_PERMISSIONS = [
    { id: 1, name: "dashboard:read", codename: "dashboard:read", description: "View Dashboard overview and revenue analytics charts" },
    { id: 2, name: "product:read", codename: "product:read", description: "View product catalog and item details" },
    { id: 3, name: "product:create", codename: "product:create", description: "Add new products to the catalog" },
    { id: 4, name: "product:update", codename: "product:update", description: "Edit product information, pricing, and media" },
    { id: 5, name: "product:delete", codename: "product:delete", description: "Remove products from the system" },
    { id: 6, name: "category:read", codename: "category:read", description: "View product categories and hierarchy" },
    { id: 7, name: "category:create", codename: "category:create", description: "Create parent categories and subcategories" },
    { id: 8, name: "category:update", codename: "category:update", description: "Modify category details and status" },
    { id: 9, name: "category:delete", codename: "category:delete", description: "Delete product categories" },
    { id: 10, name: "order:read", codename: "order:read", description: "View order listings and invoice details" },
    { id: 11, name: "order:create", codename: "order:create", description: "Create new orders for customers" },
    { id: 12, name: "order:update", codename: "order:update", description: "Update order fulfillment and payment statuses" },
    { id: 13, name: "order:delete", codename: "order:delete", description: "Cancel and delete orders" },
    { id: 14, name: "customer:read", codename: "customer:read", description: "View customer profiles and purchase history" },
    { id: 15, name: "customer:create", codename: "customer:create", description: "Register new customer accounts" },
    { id: 16, name: "customer:update", codename: "customer:update", description: "Update customer contact details and addresses" },
    { id: 17, name: "customer:delete", codename: "customer:delete", description: "Delete customer records" },
    { id: 18, name: "stock:read", codename: "stock:read", description: "Browse warehouses and inventory stock levels" },
    { id: 19, name: "stock:create", codename: "stock:create", description: "Create new warehouse locations" },
    { id: 20, name: "stock:update", codename: "stock:update", description: "Update warehouse metadata and variant quantities" },
    { id: 21, name: "store:read", codename: "store:read", description: "View showroom and retail store profiles" },
    { id: 22, name: "user:read", codename: "user:read", description: "View staff user accounts" },
    { id: 23, name: "user:create", codename: "user:create", description: "Create new staff user accounts" },
    { id: 24, name: "role:read", codename: "role:read", description: "View role-based access control definitions" },
    { id: 25, name: "activity:read", codename: "activity:read", description: "View system audit and activity logs" }
];

export const INITIAL_ACTIVITIES = [
    {
        id: 1,
        user: "admin_demo",
        status: "success",
        action: "CREATE",
        model: "Product",
        context: "Added new product 'Ashion Silk Classic Dress Shirt' to Men's Fashion",
        details: { product_id: 1, price: 85, stock: 120 },
        timestamp: "2026-10-22 17:45:10"
    },
    {
        id: 2,
        user: "admin_demo",
        status: "success",
        action: "UPDATE",
        model: "Order",
        context: "Updated order ASH-2026-002 status to DELIVERED",
        details: { order_id: 2, status: "DELIVERED", payment_status: "PAID" },
        timestamp: "2026-10-22 16:30:25"
    },
    {
        id: 3,
        user: "sarah_manager",
        status: "success",
        action: "CREATE",
        model: "Order",
        context: "Customer Liam Anderson placed new order #ASH-2026-001",
        details: { order_number: "ASH-2026-001", total: 154 },
        timestamp: "2026-10-22 15:12:00"
    },
    {
        id: 4,
        user: "michael_warehouse",
        status: "success",
        action: "UPDATE",
        model: "Stock",
        context: "Restocked 50 units of Pima Cotton Regular Fit Polo at East Coast Main Warehouse",
        details: { stock_id: 1, product_id: 2, added_quantity: 50 },
        timestamp: "2026-10-22 14:05:40"
    },
    {
        id: 5,
        user: "admin_demo",
        status: "success",
        action: "CREATE",
        model: "Category",
        context: "Created new subcategory 'Evening Gowns & Dresses'",
        details: { category_id: 21, parent: 2 },
        timestamp: "2026-10-22 11:50:18"
    },
    {
        id: 6,
        user: "david_sales",
        status: "success",
        action: "CREATE",
        model: "Customer",
        context: "Registered new VIP customer 'Sophia Martinez'",
        details: { customer_id: 2, phone: "+1 (310) 555-0198" },
        timestamp: "2026-10-22 10:20:00"
    },
    {
        id: 7,
        user: "admin_demo",
        status: "success",
        action: "UPDATE",
        model: "Store",
        context: "Updated business hours and hotline for Ashion Official Flagship Store",
        details: { store_id: 1, rating: 4.95 },
        timestamp: "2026-10-22 09:15:30"
    },
    {
        id: 8,
        user: "admin_demo",
        status: "failed",
        action: "DELETE",
        model: "User",
        context: "Security alert: Cannot delete primary Administrator account",
        details: { error: "Permission denied for superuser" },
        timestamp: "2026-10-22 08:30:12"
    }
];
