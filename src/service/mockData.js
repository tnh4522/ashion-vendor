// src/service/mockData.js
// Dữ liệu mẫu phong phú cho toàn bộ hệ thống Ashion Vendor Demo

export const INITIAL_CATEGORIES = [
    {
        id: 1,
        name: "Thời Trang Nam",
        slug: "thoi-trang-nam",
        description: "Bộ sưu tập trang phục nam thanh lịch và hiện đại",
        is_active: true,
        is_root: true,
        parent: null,
        subcategory_count: 4,
        image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=400&auto=format&fit=crop&q=80",
        meta_title: "Thời trang nam cao cấp Ashion",
        meta_description: "Áo sơ mi, áo thun, quần jeans nam chính hãng",
        sort_order: 1
    },
    {
        id: 2,
        name: "Thời Trang Nữ",
        slug: "thoi-trang-nu",
        description: "Xu hướng đầm váy, áo kiểu quý phái dành cho phái đẹp",
        is_active: true,
        is_root: true,
        parent: null,
        subcategory_count: 3,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop&q=80",
        meta_title: "Thời trang nữ phong cách Ashion",
        meta_description: "Đầm thiết kế, áo kiểu sang trọng",
        sort_order: 2
    },
    {
        id: 3,
        name: "Phụ Kiện Cao Cấp",
        slug: "phu-kien-cao-cap",
        description: "Túi xách da, kính mắt, thắt lưng thời thượng",
        is_active: true,
        is_root: true,
        parent: null,
        subcategory_count: 3,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&auto=format&fit=crop&q=80",
        meta_title: "Phụ kiện thời trang chính hãng",
        meta_description: "Túi xách, kính râm, thắt lưng da",
        sort_order: 3
    },
    {
        id: 4,
        name: "Giày & Sneaker",
        slug: "giay-sneaker",
        description: "Giày da Oxford, sneaker thể thao êm ái",
        is_active: true,
        is_root: true,
        parent: null,
        subcategory_count: 2,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=80",
        meta_title: "Bộ sưu tập giày thời trang",
        meta_description: "Sneaker và giày tây cao cấp",
        sort_order: 4
    },
    // Sub-categories cho Thời Trang Nam (id 1)
    {
        id: 11,
        name: "Áo Sơ Mi Nam",
        slug: "ao-so-mi-nam",
        description: "Sơ mi lụa tơ tằm, Oxford và công sở",
        is_active: true,
        is_root: false,
        parent: 1,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&auto=format&fit=crop&q=80",
        sort_order: 1
    },
    {
        id: 12,
        name: "Áo Thun & Polo Nam",
        slug: "ao-thun-polo-nam",
        description: "Chất liệu Cotton Pima thoáng mát, form regular fit",
        is_active: true,
        is_root: false,
        parent: 1,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80",
        sort_order: 2
    },
    {
        id: 13,
        name: "Quần Jeans & Kaki Nam",
        slug: "quan-jeans-kaki-nam",
        description: "Form Slim-fit tôn dáng, co giãn thoải mái",
        is_active: true,
        is_root: false,
        parent: 1,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&auto=format&fit=crop&q=80",
        sort_order: 3
    },
    {
        id: 14,
        name: "Áo Khoác & Blazer",
        slug: "ao-khoac-blazer-nam",
        description: "Blazer phong cách Ý, áo khoác măng tô lịch lãm",
        is_active: true,
        is_root: false,
        parent: 1,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&auto=format&fit=crop&q=80",
        sort_order: 4
    },
    // Sub-categories cho Thời Trang Nữ (id 2)
    {
        id: 21,
        name: "Đầm Dạ Hội & Váy",
        slug: "dam-da-hoi-vay",
        description: "Đầm suông, đầm xòe và đầm dạ tiệc quyến rũ",
        is_active: true,
        is_root: false,
        parent: 2,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&auto=format&fit=crop&q=80",
        sort_order: 1
    },
    {
        id: 22,
        name: "Áo Kiểu & Áo Croptop Nữ",
        slug: "ao-kieu-croptop-nu",
        description: "Thiết kế cách điệu đón đầu xu hướng thời trang",
        is_active: true,
        is_root: false,
        parent: 2,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&auto=format&fit=crop&q=80",
        sort_order: 2
    },
    {
        id: 23,
        name: "Chân Váy & Quần Tây Nữ",
        slug: "chan-vay-quan-tay-nu",
        description: "Thanh lịch cho văn phòng và năng động dạo phố",
        is_active: true,
        is_root: false,
        parent: 2,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&auto=format&fit=crop&q=80",
        sort_order: 3
    },
    // Sub-categories cho Phụ Kiện (id 3)
    {
        id: 31,
        name: "Túi Xách Da Thật",
        slug: "tui-xach-da-that",
        description: "Chất da bò thật 100%, đường may thủ công tỉ mỉ",
        is_active: true,
        is_root: false,
        parent: 3,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&auto=format&fit=crop&q=80",
        sort_order: 1
    },
    {
        id: 32,
        name: "Kính Mát Chống UV",
        slug: "kinh-mat-chong-uv",
        description: "Gọng titan bền bỉ, tròng kính phân cực chống lóa",
        is_active: true,
        is_root: false,
        parent: 3,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&auto=format&fit=crop&q=80",
        sort_order: 2
    },
    {
        id: 33,
        name: "Thắt Lưng & Ví Da",
        slug: "that-lung-vi-da",
        description: "Khóa kim loại chống gỉ, thiết kế sang trọng",
        is_active: true,
        is_root: false,
        parent: 3,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&auto=format&fit=crop&q=80",
        sort_order: 3
    },
    // Sub-categories cho Giày (id 4)
    {
        id: 41,
        name: "Sneaker Năng Động",
        slug: "sneaker-nang-dong",
        description: "Đế boost êm chân, phối màu phong cách streetwear",
        is_active: true,
        is_root: false,
        parent: 4,
        subcategory_count: 0,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400&auto=format&fit=crop&q=80",
        sort_order: 1
    },
    {
        id: 42,
        name: "Giày Tây & Loafer",
        slug: "giay-tay-loafer",
        description: "Giày Derby, Oxford và Loafer chuẩn phong cách quý ông",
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
        brand_description: "Dòng sản phẩm độc quyền cao cấp với phong cách tối giản và tinh tế từ Ashion Brand.",
        website: "https://ashion-vendor.onrender.com"
    },
    {
        id: 2,
        brand_name: "Zara Haute",
        brand_logo: "https://images.unsplash.com/photo-1544441893-675973e31985?w=200&auto=format&fit=crop&q=80",
        brand_description: "Phong cách thời trang Châu Âu bắt kịp mọi xu hướng thế giới mới nhất.",
        website: "https://www.zara.com"
    },
    {
        id: 3,
        brand_name: "Uniqlo LifeWear",
        brand_logo: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=200&auto=format&fit=crop&q=80",
        brand_description: "Thời trang đơn giản, chất lượng cao, mang lại sự thoải mái tối đa mỗi ngày.",
        website: "https://www.uniqlo.com"
    },
    {
        id: 4,
        brand_name: "Gucci Exclusive",
        brand_logo: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&auto=format&fit=crop&q=80",
        brand_description: "Đẳng cấp xa xỉ của biểu tượng thời trang cao cấp thế giới từ nước Ý.",
        website: "https://www.gucci.com"
    },
    {
        id: 5,
        brand_name: "Nike Sportswear",
        brand_logo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&auto=format&fit=crop&q=80",
        brand_description: "Biểu tượng thể thao, truyền cảm hứng năng động cho mọi phong cách sống trẻ.",
        website: "https://www.nike.com"
    },
    {
        id: 6,
        brand_name: "Routine Vietnam",
        brand_logo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=200&auto=format&fit=crop&q=80",
        brand_description: "Thương hiệu thời trang nam nữ may đo hiện đại hàng đầu Việt Nam.",
        website: "https://routine.vn"
    }
];

export const INITIAL_STOCKS = [
    {
        id: 1,
        name: "Kho Tổng Miền Nam (TP.HCM)",
        description: "Trung tâm phân phối logistics chính, lưu trữ hơn 20,000 mặt hàng thời trang Ashion",
        location: "Khu Công Nghệ Cao, P. Long Thạnh Mỹ, TP. Thủ Đức, TP. Hồ Chí Minh"
    },
    {
        id: 2,
        name: "Kho Phân Phối Miền Bắc (Hà Nội)",
        description: "Kho trung chuyển phục vụ giao hàng hỏa tốc khu vực Hà Nội và các tỉnh phía Bắc",
        location: "Khu Kho Ngoại Quan, Đường Cổ Bi, Gia Lâm, Hà Nội"
    },
    {
        id: 3,
        name: "Kho Flagship Showroom Quận 1",
        description: "Kho tại cửa hàng trưng bày trung tâm, sẵn sàng giao đơn nội thành trong 2 giờ",
        location: "Tầng B1, Số 68 Đường Nguyễn Huệ, P. Bến Nghé, Quận 1, TP. Hồ Chí Minh"
    },
    {
        id: 4,
        name: "Kho Trung Chuyển Miền Trung (Đà Nẵng)",
        description: "Kho logistics phục vụ Đà Nẵng, Huế, Quảng Nam và các tỉnh lân cận",
        location: "KCN Hòa Cầm, Phường Hòa Thọ Tây, Quận Cẩm Lệ, TP. Đà Nẵng"
    }
];

export const INITIAL_PRODUCTS = [
    {
        id: 1,
        name: "Áo Sơ Mi Lụa Ashion Silk Classic",
        slug: "ao-so-mi-lua-ashion-silk-classic",
        category: 11,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 650000,
        original_price: 850000,
        stock: 120,
        status: "ACTIVE",
        is_featured: true,
        description: "Chất liệu lụa tơ tằm mềm mại, thoáng khí, chống nhăn tốt. Phù hợp cho môi trường công sở lịch lãm hoặc dự sự kiện sang trọng.",
        images: [
            { id: 101, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=80" },
            { id: 102, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "M, L, XL",
        colors: "TRẮNG, XANH NAVY",
        sku: "ASH-SHIRT-001",
        stock_variants: [
            { id: 1, variant_id: 1, variant_name: "M - TRẮNG", size: "M", color: "TRẮNG", quantity: 40, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 2, variant_id: 2, variant_name: "L - TRẮNG", size: "L", color: "TRẮNG", quantity: 50, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 3, variant_id: 3, variant_name: "XL - XANH NAVY", size: "XL", color: "XANH NAVY", quantity: 30, stock: { id: 2, name: "Kho Phân Phối Miền Bắc (Hà Nội)" } }
        ],
        created_at: "2026-09-10T08:30:00Z"
    },
    {
        id: 2,
        name: "Áo Polo Nam Cotton Pima Form Regular",
        slug: "ao-polo-nam-cotton-pima-form-regular",
        category: 12,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 420000,
        original_price: 550000,
        stock: 210,
        status: "ACTIVE",
        is_featured: true,
        description: "Cotton Pima nhập khẩu siêu mịn, thấm hút mồ hôi tối ưu, bo dệt cổ tinh tế không bai dão.",
        images: [
            { id: 201, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "M, L, XL",
        colors: "ĐEN, XANH RÊU, GHI XÁM",
        sku: "ASH-POLO-002",
        stock_variants: [
            { id: 4, variant_id: 4, variant_name: "M - ĐEN", size: "M", color: "ĐEN", quantity: 70, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 5, variant_id: 5, variant_name: "L - XANH RÊU", size: "L", color: "XANH RÊU", quantity: 80, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 6, variant_id: 6, variant_name: "XL - GHI XÁM", size: "XL", color: "GHI XÁM", quantity: 60, stock: { id: 3, name: "Kho Flagship Showroom Quận 1" } }
        ],
        created_at: "2026-09-12T10:15:00Z"
    },
    {
        id: 3,
        name: "Đầm Dạ Hội Đuôi Cá Nhung Đỏ Velvet",
        slug: "dam-da-hoi-duoi-ca-nhung-do-velvet",
        category: 21,
        brand: 2,
        brand_name: "Zara Haute",
        price: 1850000,
        original_price: 2200000,
        stock: 45,
        status: "ACTIVE",
        is_featured: true,
        description: "Chất nhung cao cấp đính hạt cườm thủ công tôn vinh vóc dáng quý phái trong các buổi dạ tiệc.",
        images: [
            { id: 301, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "S, M",
        colors: "ĐỎ RUBY",
        sku: "ZARA-DRESS-003",
        stock_variants: [
            { id: 7, variant_id: 7, variant_name: "S - ĐỎ RUBY", size: "S", color: "ĐỎ RUBY", quantity: 20, stock: { id: 3, name: "Kho Flagship Showroom Quận 1" } },
            { id: 8, variant_id: 8, variant_name: "M - ĐỎ RUBY", size: "M", color: "ĐỎ RUBY", quantity: 25, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } }
        ],
        created_at: "2026-09-15T14:20:00Z"
    },
    {
        id: 4,
        name: "Áo Blazer Nam Phong Cách Ý Slim-fit",
        slug: "ao-blazer-nam-phong-cach-y-slim-fit",
        category: 14,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 1450000,
        original_price: 1900000,
        stock: 65,
        status: "ACTIVE",
        is_featured: true,
        description: "Phom dáng may đo chuẩn Ý, lớp lót lụa mềm mại, tôn vinh phong thái lịch lãm của quý ông.",
        images: [
            { id: 401, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "48, 50",
        colors: "XANH NAVY, GHI CHÌ",
        sku: "ASH-BLAZER-004",
        stock_variants: [
            { id: 9, variant_id: 9, variant_name: "48 - XANH NAVY", size: "48", color: "XANH NAVY", quantity: 30, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 10, variant_id: 10, variant_name: "50 - GHI CHÌ", size: "50", color: "GHI CHÌ", quantity: 35, stock: { id: 2, name: "Kho Phân Phối Miền Bắc (Hà Nội)" } }
        ],
        created_at: "2026-09-18T09:00:00Z"
    },
    {
        id: 5,
        name: "Túi Xách Nữ Da Bò Thật Crossbody",
        slug: "tui-xach-nu-da-bo-that-crossbody",
        category: 31,
        brand: 4,
        brand_name: "Gucci Exclusive",
        price: 2450000,
        original_price: 2900000,
        stock: 35,
        status: "ACTIVE",
        is_featured: true,
        description: "Chất liệu 100% da bò nguyên tấm nhập khẩu Ý, phụ kiện mạ vàng chống xỉn màu.",
        images: [
            { id: 501, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "FREESIZE",
        colors: "NÂU COGNAC, ĐEN",
        sku: "GUCCI-BAG-005",
        stock_variants: [
            { id: 11, variant_id: 11, variant_name: "FREESIZE - NÂU COGNAC", size: "FREESIZE", color: "NÂU COGNAC", quantity: 20, stock: { id: 3, name: "Kho Flagship Showroom Quận 1" } },
            { id: 12, variant_id: 12, variant_name: "FREESIZE - ĐEN", size: "FREESIZE", color: "ĐEN", quantity: 15, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } }
        ],
        created_at: "2026-09-20T11:45:00Z"
    },
    {
        id: 6,
        name: "Giày Sneaker Retro Streetwear V2",
        slug: "giay-sneaker-retro-streetwear-v2",
        category: 41,
        brand: 5,
        brand_name: "Nike Sportswear",
        price: 1290000,
        original_price: 1650000,
        stock: 95,
        status: "ACTIVE",
        is_featured: false,
        description: "Đế đệm khí êm ái, bảo vệ khớp gối khi vận động, phối màu vintage cuốn hút.",
        images: [
            { id: 601, image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "40, 41, 42",
        colors: "TRẮNG PHỐI ĐỎ",
        sku: "NIKE-SNK-006",
        stock_variants: [
            { id: 13, variant_id: 13, variant_name: "40 - TRẮNG PHỐI ĐỎ", size: "40", color: "TRẮNG PHỐI ĐỎ", quantity: 30, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 14, variant_id: 14, variant_name: "41 - TRẮNG PHỐI ĐỎ", size: "41", color: "TRẮNG PHỐI ĐỎ", quantity: 35, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 15, variant_id: 15, variant_name: "42 - TRẮNG PHỐI ĐỎ", size: "42", color: "TRẮNG PHỐI ĐỎ", quantity: 30, stock: { id: 4, name: "Kho Trung Chuyển Miền Trung (Đà Nẵng)" } }
        ],
        created_at: "2026-09-22T16:10:00Z"
    },
    {
        id: 7,
        name: "Quần Jeans Nam Selvedge Raw Denim",
        slug: "quan-jeans-nam-selvedge-raw-denim",
        category: 13,
        brand: 6,
        brand_name: "Routine Vietnam",
        price: 790000,
        original_price: 990000,
        stock: 80,
        status: "ACTIVE",
        is_featured: false,
        description: "Chất vải Selvedge Denim dệt thoi truyền thống, độ bền vượt trội, phai màu tự nhiên sau thời gian sử dụng.",
        images: [
            { id: 701, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "30, 31, 32",
        colors: "CHÀM ĐẬM",
        sku: "ROUTINE-JNS-007",
        stock_variants: [
            { id: 16, variant_id: 16, variant_name: "30 - CHÀM ĐẬM", size: "30", color: "CHÀM ĐẬM", quantity: 25, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 17, variant_id: 17, variant_name: "31 - CHÀM ĐẬM", size: "31", color: "CHÀM ĐẬM", quantity: 30, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 18, variant_id: 18, variant_name: "32 - CHÀM ĐẬM", size: "32", color: "CHÀM ĐẬM", quantity: 25, stock: { id: 2, name: "Kho Phân Phối Miền Bắc (Hà Nội)" } }
        ],
        created_at: "2026-09-25T13:30:00Z"
    },
    {
        id: 8,
        name: "Kính Mát Mắt Mèo Gọng Titan Cao Cấp",
        slug: "kinh-mat-mat-meo-gong-titan-cao-cap",
        category: 32,
        brand: 4,
        brand_name: "Gucci Exclusive",
        price: 890000,
        original_price: 1200000,
        stock: 50,
        status: "ACTIVE",
        is_featured: false,
        description: "Mắt kính chống tia UV400 chuẩn châu Âu, gọng hợp kim titan siêu nhẹ không gây mỏi sống mũi.",
        images: [
            { id: 801, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "STANDARD",
        colors: "VÀNG GOLD, BẠC SILVER",
        sku: "GUCCI-SUN-008",
        stock_variants: [
            { id: 19, variant_id: 19, variant_name: "STANDARD - VÀNG GOLD", size: "STANDARD", color: "VÀNG GOLD", quantity: 25, stock: { id: 3, name: "Kho Flagship Showroom Quận 1" } },
            { id: 20, variant_id: 20, variant_name: "STANDARD - BẠC SILVER", size: "STANDARD", color: "BẠC SILVER", quantity: 25, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } }
        ],
        created_at: "2026-09-28T15:00:00Z"
    },
    {
        id: 9,
        name: "Giày Tây Oxford Da Bò Nhập Khẩu",
        slug: "giay-tay-oxford-da-bo-nhap-khau",
        category: 42,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 1680000,
        original_price: 2100000,
        stock: 40,
        status: "ACTIVE",
        is_featured: false,
        description: "Đóng thủ công theo phương pháp Goodyear welted trứ danh, đế da thật êm ái bền bỉ.",
        images: [
            { id: 901, image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "40, 41, 42",
        colors: "NÂU ĐẬM",
        sku: "ASH-OXF-009",
        stock_variants: [
            { id: 21, variant_id: 21, variant_name: "40 - NÂU ĐẬM", size: "40", color: "NÂU ĐẬM", quantity: 15, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 22, variant_id: 22, variant_name: "41 - NÂU ĐẬM", size: "41", color: "NÂU ĐẬM", quantity: 15, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 23, variant_id: 23, variant_name: "42 - NÂU ĐẬM", size: "42", color: "NÂU ĐẬM", quantity: 10, stock: { id: 3, name: "Kho Flagship Showroom Quận 1" } }
        ],
        created_at: "2026-10-01T09:40:00Z"
    },
    {
        id: 10,
        name: "Áo Len Dệt Kim Cổ Lọ Nữ Cashmere",
        slug: "ao-len-det-kim-co-lo-nu-cashmere",
        category: 22,
        brand: 3,
        brand_name: "Uniqlo LifeWear",
        price: 850000,
        original_price: 1100000,
        stock: 90,
        status: "ACTIVE",
        is_featured: true,
        description: "100% sợi len Cashmere tự nhiên giữ ấm hoàn hảo, nhẹ nhàng mềm mịn không gây ngứa da.",
        images: [
            { id: 1001, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "S, M, L",
        colors: "BE KEM, HỒNG PASTEL",
        sku: "UNIQLO-KNT-010",
        stock_variants: [
            { id: 24, variant_id: 24, variant_name: "S - BE KEM", size: "S", color: "BE KEM", quantity: 30, stock: { id: 2, name: "Kho Phân Phối Miền Bắc (Hà Nội)" } },
            { id: 25, variant_id: 25, variant_name: "M - BE KEM", size: "M", color: "BE KEM", quantity: 35, stock: { id: 2, name: "Kho Phân Phối Miền Bắc (Hà Nội)" } },
            { id: 26, variant_id: 26, variant_name: "L - HỒNG PASTEL", size: "L", color: "HỒNG PASTEL", quantity: 25, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } }
        ],
        created_at: "2026-10-03T11:20:00Z"
    },
    {
        id: 11,
        name: "Chân Váy Xếp Ly Midi Nữ Thanh Lịch",
        slug: "chan-vay-xep-ly-midi-nu-thanh-lich",
        category: 23,
        brand: 2,
        brand_name: "Zara Haute",
        price: 590000,
        original_price: 750000,
        stock: 75,
        status: "ACTIVE",
        is_featured: false,
        description: "Nếp ly xếp tỉ mỉ không mất form khi giặt, cạp thun co giãn thoải mái khi ngồi làm việc lâu.",
        images: [
            { id: 1101, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "S, M, L",
        colors: "ĐEN, XANH MINT, NÂU TÂY",
        sku: "ZARA-SKT-011",
        stock_variants: [
            { id: 27, variant_id: 27, variant_name: "S - ĐEN", size: "S", color: "ĐEN", quantity: 25, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 28, variant_id: 28, variant_name: "M - XANH MINT", size: "M", color: "XANH MINT", quantity: 30, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 29, variant_id: 29, variant_name: "L - NÂU TÂY", size: "L", color: "NÂU TÂY", quantity: 20, stock: { id: 3, name: "Kho Flagship Showroom Quận 1" } }
        ],
        created_at: "2026-10-05T14:15:00Z"
    },
    {
        id: 12,
        name: "Thắt Lưng Da Bò Khóa Tự Động Ashion",
        slug: "that-lung-da-bo-khoa-tu-dong-ashion",
        category: 33,
        brand: 1,
        brand_name: "Ashion Signature",
        price: 380000,
        original_price: 490000,
        stock: 140,
        status: "ACTIVE",
        is_featured: false,
        description: "Khóa ray trượt tự động hợp kim chống trầy, da bò hai lớp dẻo dai bảo hành 2 năm.",
        images: [
            { id: 1201, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80" }
        ],
        sizes: "120CM",
        colors: "ĐEN NHÁM, NÂU CÀ PHÊ",
        sku: "ASH-BLT-012",
        stock_variants: [
            { id: 30, variant_id: 30, variant_name: "120CM - ĐEN NHÁM", size: "120CM", color: "ĐEN NHÁM", quantity: 80, stock: { id: 1, name: "Kho Tổng Miền Nam (TP.HCM)" } },
            { id: 31, variant_id: 31, variant_name: "120CM - NÂU CÀ PHÊ", size: "120CM", color: "NÂU CÀ PHÊ", quantity: 60, stock: { id: 2, name: "Kho Phân Phối Miền Bắc (Hà Nội)" } }
        ],
        created_at: "2026-10-08T16:00:00Z"
    }
];

export const INITIAL_CUSTOMERS = [
    {
        id: 1,
        first_name: "Nguyễn Văn",
        last_name: "An",
        email: "nguyenvanan.tech@gmail.com",
        phone_number: "0908123456",
        gender: "male",
        date_of_birth: "1994-05-18",
        address: {
            province: "79",
            district: "760",
            ward: "26734",
            street: "Tòa nhà Landmark 81, 720A Điện Biên Phủ, Phường 22, Bình Thạnh, TP.HCM"
        },
        city: "Hồ Chí Minh",
        country: "Việt Nam",
        total_orders: 8,
        total_spent: 9850000,
        created_at: "2026-08-15T09:00:00Z"
    },
    {
        id: 2,
        first_name: "Trần Thị",
        last_name: "Thu Hương",
        email: "thuhuong.fashion@gmail.com",
        phone_number: "0912345678",
        gender: "female",
        date_of_birth: "1996-11-24",
        address: {
            province: "79",
            district: "760",
            ward: "26740",
            street: "45 Lê Lợi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh"
        },
        city: "Hồ Chí Minh",
        country: "Việt Nam",
        total_orders: 12,
        total_spent: 18400000,
        created_at: "2026-08-18T10:30:00Z"
    },
    {
        id: 3,
        first_name: "Lê Hoàng",
        last_name: "Nam",
        email: "nam.lehoang92@gmail.com",
        phone_number: "0933888999",
        gender: "male",
        date_of_birth: "1992-03-08",
        address: {
            province: "01",
            district: "001",
            ward: "00001",
            street: "28 Tràng Tiền, Phường Tràng Tiền, Quận Hoàn Kiếm, Hà Nội"
        },
        city: "Hà Nội",
        country: "Việt Nam",
        total_orders: 5,
        total_spent: 6200000,
        created_at: "2026-08-20T14:15:00Z"
    },
    {
        id: 4,
        first_name: "Phạm Minh",
        last_name: "Tuấn",
        email: "tuan.phamminh@outlook.com",
        phone_number: "0987654321",
        gender: "male",
        date_of_birth: "1990-12-12",
        address: {
            province: "48",
            district: "490",
            ward: "20194",
            street: "15 Bạch Đằng, Phường Thạch Thang, Quận Hải Châu, Đà Nẵng"
        },
        city: "Đà Nẵng",
        country: "Việt Nam",
        total_orders: 3,
        total_spent: 4100000,
        created_at: "2026-08-25T16:40:00Z"
    },
    {
        id: 5,
        first_name: "Vũ Thu",
        last_name: "Trang",
        email: "trang.vuthu@gmail.com",
        phone_number: "0977112233",
        gender: "female",
        date_of_birth: "1998-07-05",
        address: {
            province: "79",
            district: "769",
            ward: "27130",
            street: "12 Nguyễn Thị Thập, Khu đô thị Him Lam, Quận 7, TP.HCM"
        },
        city: "Hồ Chí Minh",
        country: "Việt Nam",
        total_orders: 7,
        total_spent: 8750000,
        created_at: "2026-09-01T08:20:00Z"
    },
    {
        id: 6,
        first_name: "Đỗ Hải",
        last_name: "Đăng",
        email: "haidang.do@gmail.com",
        phone_number: "0909555666",
        gender: "male",
        date_of_birth: "1995-09-19",
        address: {
            province: "01",
            district: "005",
            ward: "00160",
            street: "88 Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy, Hà Nội"
        },
        city: "Hà Nội",
        country: "Việt Nam",
        total_orders: 2,
        total_spent: 1950000,
        created_at: "2026-09-05T11:00:00Z"
    }
];

export const INITIAL_ORDERS = [
    {
        id: 1,
        order_number: "ASH-2026-001",
        customer: 1,
        customer_name: "Nguyễn Văn An",
        subtotal_price: 1070000,
        shipping_cost: 30000,
        discount_amount: 50000,
        tax_amount: 0,
        total_price: 1050000,
        shipping_method: "GHN_STANDARD",
        payment_method: "COD",
        payment_status: "PAID",
        status: "DELIVERED",
        note: "Giao trong giờ hành chính, gọi trước 15 phút.",
        shipping_address: "Tòa nhà Landmark 81, 720A Điện Biên Phủ, Phường 22, Bình Thạnh, TP.HCM",
        billing_address: "Tòa nhà Landmark 81, 720A Điện Biên Phủ, Phường 22, Bình Thạnh, TP.HCM",
        items: [
            { id: 1, product: 1, quantity: 1, price: 650000, size: "L", color: "Trắng" },
            { id: 2, product: 2, quantity: 1, price: 420000, size: "L", color: "Xanh rêu" }
        ],
        created_at: "2026-10-18T09:30:00Z",
        updated_at: "2026-10-20T14:20:00Z"
    },
    {
        id: 2,
        order_number: "ASH-2026-002",
        customer: 2,
        customer_name: "Trần Thị Thu Hương",
        subtotal_price: 4300000,
        shipping_cost: 0,
        discount_amount: 200000,
        tax_amount: 0,
        total_price: 4100000,
        shipping_method: "GHN_EXPRESS",
        payment_method: "CREDIT_CARD",
        payment_status: "PAID",
        status: "DELIVERED",
        note: "Đóng gói cẩn thận có túi quà tặng thương hiệu Ashion.",
        shipping_address: "45 Lê Lợi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
        billing_address: "45 Lê Lợi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
        items: [
            { id: 3, product: 3, quantity: 1, price: 1850000, size: "M", color: "Đỏ Ruby" },
            { id: 4, product: 5, quantity: 1, price: 2450000, size: "Freesize", color: "Nâu Cognac" }
        ],
        created_at: "2026-10-19T11:15:00Z",
        updated_at: "2026-10-21T10:00:00Z"
    },
    {
        id: 3,
        order_number: "ASH-2026-003",
        customer: 3,
        customer_name: "Lê Hoàng Nam",
        subtotal_price: 2240000,
        shipping_cost: 40000,
        discount_amount: 100000,
        tax_amount: 0,
        total_price: 2180000,
        shipping_method: "GHN_STANDARD",
        payment_method: "BANK_TRANSFER",
        payment_status: "PAID",
        status: "SHIPPED",
        note: "Đã chuyển khoản qua Vietcombank kèm mã đơn.",
        shipping_address: "28 Tràng Tiền, Phường Tràng Tiền, Quận Hoàn Kiếm, Hà Nội",
        billing_address: "28 Tràng Tiền, Phường Tràng Tiền, Quận Hoàn Kiếm, Hà Nội",
        items: [
            { id: 5, product: 4, quantity: 1, price: 1450000, size: "50", color: "Ghi Chì" },
            { id: 6, product: 7, quantity: 1, price: 790000, size: "32", color: "Chàm Đậm" }
        ],
        created_at: "2026-10-20T14:40:00Z",
        updated_at: "2026-10-21T16:30:00Z"
    },
    {
        id: 4,
        order_number: "ASH-2026-004",
        customer: 4,
        customer_name: "Phạm Minh Tuấn",
        subtotal_price: 1290000,
        shipping_cost: 35000,
        discount_amount: 0,
        tax_amount: 0,
        total_price: 1325000,
        shipping_method: "GHN_STANDARD",
        payment_method: "COD",
        payment_status: "UNPAID",
        status: "PROCESSING",
        note: "Kiểm tra kỹ size 42 trước khi giao hàng.",
        shipping_address: "15 Bạch Đằng, Phường Thạch Thang, Quận Hải Châu, Đà Nẵng",
        billing_address: "15 Bạch Đằng, Phường Thạch Thang, Quận Hải Châu, Đà Nẵng",
        items: [
            { id: 7, product: 6, quantity: 1, price: 1290000, size: "42", color: "Trắng Phối Đỏ" }
        ],
        created_at: "2026-10-21T08:10:00Z",
        updated_at: "2026-10-21T08:15:00Z"
    },
    {
        id: 5,
        order_number: "ASH-2026-005",
        customer: 5,
        customer_name: "Vũ Thu Trang",
        subtotal_price: 1440000,
        shipping_cost: 30000,
        discount_amount: 70000,
        tax_amount: 0,
        total_price: 1400000,
        shipping_method: "GHN_STANDARD",
        payment_method: "PAYPAL",
        payment_status: "PAID",
        status: "PROCESSING",
        note: "Giao tận tay bảo vệ chung cư nếu không nghe máy.",
        shipping_address: "12 Nguyễn Thị Thập, Khu đô thị Him Lam, Quận 7, TP.HCM",
        billing_address: "12 Nguyễn Thị Thập, Khu đô thị Him Lam, Quận 7, TP.HCM",
        items: [
            { id: 8, product: 10, quantity: 1, price: 850000, size: "S", color: "Be Kem" },
            { id: 9, product: 11, quantity: 1, price: 590000, size: "M", color: "Xanh Mint" }
        ],
        created_at: "2026-10-21T15:00:00Z",
        updated_at: "2026-10-21T15:05:00Z"
    },
    {
        id: 6,
        order_number: "ASH-2026-006",
        customer: 6,
        customer_name: "Đỗ Hải Đăng",
        subtotal_price: 1270000,
        shipping_cost: 30000,
        discount_amount: 0,
        tax_amount: 0,
        total_price: 1300000,
        shipping_method: "GHN_STANDARD",
        payment_method: "COD",
        payment_status: "UNPAID",
        status: "PENDING",
        note: "Đơn hàng đang chờ nhân viên kiểm duyệt số lượng kho.",
        shipping_address: "88 Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy, Hà Nội",
        billing_address: "88 Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy, Hà Nội",
        items: [
            { id: 10, product: 8, quantity: 1, price: 890000, size: "Standard", color: "Vàng Gold / Mắt Trà" },
            { id: 11, product: 12, quantity: 1, price: 380000, size: "120cm", color: "Đen Nhám" }
        ],
        created_at: "2026-10-22T08:45:00Z",
        updated_at: "2026-10-22T08:45:00Z"
    }
];

export const INITIAL_STORES = [
    {
        id: 1,
        store_name: "Ashion Official Flagship Store",
        store_description: "Showroom thời trang cao cấp độc quyền lớn nhất hệ thống với trải nghiệm mua sắm sang trọng chuẩn 5 sao, bộ sưu tập giới hạn và tư vấn phong cách riêng.",
        address: JSON.stringify({
            address: "Số 68 Đường Nguyễn Huệ, Phường Bến Nghé",
            city: "Hồ Chí Minh",
            state: "Quận 1",
            country: "Việt Nam",
            zip_code: "700000"
        }),
        city: "Hồ Chí Minh",
        state: "Quận 1",
        country: "Việt Nam",
        zip_code: "700000",
        policies: "Bảo hành 2 năm cho tất cả sản phẩm da thật. Miễn phí đổi hàng trong vòng 15 ngày tại showroom.",
        return_policy: "Chấp nhận hoàn tiền hoặc đổi size trực tiếp tại showroom trong vòng 30 ngày nếu lỗi từ nhà sản xuất.",
        shipping_policy: "Giao hỏa tốc nội thành 2h miễn phí cho đơn trên 1.000.000đ. Giao hàng toàn quốc 24-48h.",
        total_sales: "5.850.000.000đ",
        joined_date: "2023-01-10",
        is_verified: true,
        seller_rating: 4.95,
        phone_number: "028 3822 9999",
        email: "flagship.store@ashion.com",
        store_logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        store_name: "Ashion Vincom Center Bà Triệu",
        store_description: "Showroom trung tâm mua sắm sầm uất thủ đô Hà Nội",
        address: JSON.stringify({
            address: "Tầng 2, TTTM Vincom Center, 191 Bà Triệu, Phường Lê Đại Hành",
            city: "Hà Nội",
            state: "Hai Bà Trưng",
            country: "Việt Nam",
            zip_code: "100000"
        }),
        city: "Hà Nội",
        state: "Hai Bà Trưng",
        country: "Việt Nam",
        zip_code: "100000",
        policies: "Áp dụng đầy đủ chính sách thành viên Ashion VIP.",
        return_policy: "Đổi mẫu/size trực tiếp tại quầy trong 14 ngày.",
        shipping_policy: "Hỗ trợ ship COD toàn miền Bắc.",
        total_sales: "3.220.000.000đ",
        joined_date: "2023-06-15",
        is_verified: true,
        seller_rating: 4.85,
        phone_number: "024 3974 8888",
        email: "vincom.hn@ashion.com",
        store_logo: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        store_name: "Ashion Vincom Plaza Ngô Quyền Đà Nẵng",
        store_description: "Điểm đến thời trang phong cách hàng đầu khu vực miền Trung",
        address: "Tầng 1, 910A Ngô Quyền, Phường An Hải Bắc",
        city: "Đà Nẵng",
        state: "Sơn Trà",
        country: "Việt Nam",
        zip_code: "550000",
        policies: "Đồng bộ giá và chương trình khuyến mãi toàn hệ thống.",
        return_policy: "Đổi trả thuận tiện trong 7 ngày.",
        shipping_policy: "Giao hàng nhanh toàn quốc.",
        total_sales: "1.280.000.000đ",
        joined_date: "2024-02-20",
        is_verified: true,
        seller_rating: 4.85,
        phone_number: "02363996688",
        email: "danang@ashion.com",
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
        phone_number: "0988888888",
        role: "ADMIN",
        is_active: true,
        date_of_birth: "1990-01-01",
        gender: "male",
        bio: "Quản trị viên trưởng hệ thống phân phối thời trang cao cấp Ashion Global",
        profile_picture: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
        social_links: {
            facebook: "https://facebook.com/ashion",
            twitter: "https://twitter.com/ashion",
            instagram: "https://instagram.com/ashion"
        }
    },
    {
        id: 2,
        username: "nguyen_quanly",
        email: "quanly.hcm@ashion.com",
        first_name: "Trần",
        last_name: "Quản Lý",
        phone_number: "0912888777",
        role: "MANAGER",
        is_active: true,
        date_of_birth: "1992-06-14",
        gender: "female",
        bio: "Giám sát vận hành cửa hàng & chăm sóc khách hàng VIP",
        profile_picture: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        username: "le_banhang",
        email: "banhang01@ashion.com",
        first_name: "Lê",
        last_name: "Văn Thuận",
        phone_number: "0934112233",
        role: "STAFF",
        is_active: true,
        date_of_birth: "1998-04-20",
        gender: "male",
        bio: "Tư vấn viên phong cách thời trang (Stylist)",
        profile_picture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        username: "pham_thukho",
        email: "kho.tong@ashion.com",
        first_name: "Phạm",
        last_name: "Hoàng Long",
        phone_number: "0978999888",
        role: "WAREHOUSE",
        is_active: true,
        date_of_birth: "1995-10-30",
        gender: "male",
        bio: "Trưởng kho điều phối xuất nhập hàng và đóng gói",
        profile_picture: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80"
    }
];

export const INITIAL_ROLES = [
    {
        id: 1,
        name: "ADMIN",
        description: "Quản trị viên toàn quyền hệ thống, quản lý cấu hình, phân quyền và dữ liệu.",
        permissions: ["*"],
        user_count: 1
    },
    {
        id: 2,
        name: "MANAGER",
        description: "Quản lý chi nhánh, duyệt đơn hàng, quản lý kho và xem báo cáo tài chính.",
        permissions: ["dashboard:read", "store:read", "store:update", "product:read", "product:create", "product:update", "order:read", "order:update", "customer:read", "stock:read"],
        user_count: 1
    },
    {
        id: 3,
        name: "STAFF",
        description: "Nhân viên bán hàng, tạo và tra cứu đơn hàng, hỗ trợ khách hàng.",
        permissions: ["product:read", "order:read", "order:create", "customer:read", "customer:create"],
        user_count: 1
    },
    {
        id: 4,
        name: "WAREHOUSE",
        description: "Nhân viên phụ trách kho, quản lý tồn kho và cập nhật số lượng biến thể.",
        permissions: ["stock:read", "stock:create", "stock:update", "product:read", "delivery:read"],
        user_count: 1
    }
];

export const INITIAL_PERMISSIONS = [
    { id: 1, name: "dashboard:read", codename: "dashboard:read", description: "Xem tổng quan Dashboard và biểu đồ doanh thu" },
    { id: 2, name: "product:read", codename: "product:read", description: "Xem danh sách và chi tiết sản phẩm" },
    { id: 3, name: "product:create", codename: "product:create", description: "Thêm sản phẩm mới vào danh mục" },
    { id: 4, name: "product:update", codename: "product:update", description: "Chỉnh sửa thông tin, giá bán và hình ảnh sản phẩm" },
    { id: 5, name: "product:delete", codename: "product:delete", description: "Xóa sản phẩm khỏi hệ thống" },
    { id: 6, name: "category:read", codename: "category:read", description: "Xem danh mục và phân loại sản phẩm" },
    { id: 7, name: "category:create", codename: "category:create", description: "Tạo mới danh mục cha và danh mục con" },
    { id: 8, name: "category:update", codename: "category:update", description: "Sửa đổi thông tin danh mục" },
    { id: 9, name: "category:delete", codename: "category:delete", description: "Xóa danh mục sản phẩm" },
    { id: 10, name: "order:read", codename: "order:read", description: "Xem danh sách và chi tiết các đơn đặt hàng" },
    { id: 11, name: "order:create", codename: "order:create", description: "Tạo đơn hàng mới cho khách hàng" },
    { id: 12, name: "order:update", codename: "order:update", description: "Cập nhật trạng thái đơn hàng và thanh toán" },
    { id: 13, name: "order:delete", codename: "order:delete", description: "Hủy và xóa đơn hàng" },
    { id: 14, name: "customer:read", codename: "customer:read", description: "Xem hồ sơ khách hàng và lịch sử mua sắm" },
    { id: 15, name: "customer:create", codename: "customer:create", description: "Đăng ký thông tin khách hàng mới" },
    { id: 16, name: "customer:update", codename: "customer:update", description: "Cập nhật thông tin địa chỉ và SĐT khách hàng" },
    { id: 17, name: "customer:delete", codename: "customer:delete", description: "Xóa khách hàng" },
    { id: 18, name: "stock:read", codename: "stock:read", description: "Tra cứu danh sách kho bãi và số lượng tồn kho" },
    { id: 19, name: "stock:create", codename: "stock:create", description: "Tạo kho bãi mới" },
    { id: 20, name: "stock:update", codename: "stock:update", description: "Cập nhật thông tin kho và số lượng biến thể" },
    { id: 21, name: "store:read", codename: "store:read", description: "Xem thông tin chuỗi showroom và cửa hàng" },
    { id: 22, name: "user:read", codename: "user:read", description: "Xem danh sách tài khoản nhân viên" },
    { id: 23, name: "user:create", codename: "user:create", description: "Tạo tài khoản người dùng mới" },
    { id: 24, name: "role:read", codename: "role:read", description: "Xem phân quyền vai trò người dùng" },
    { id: 25, name: "activity:read", codename: "activity:read", description: "Xem nhật ký kiểm toán hệ thống" }
];

export const INITIAL_ACTIVITIES = [
    {
        id: 1,
        user: "admin_demo",
        status: "success",
        action: "CREATE",
        model: "Product",
        context: "Thêm mới sản phẩm 'Áo Sơ Mi Lụa Ashion Silk Classic' vào danh mục Thời Trang Nam",
        details: { product_id: 1, price: 650000, stock: 120 },
        timestamp: "2026-10-22 17:45:10"
    },
    {
        id: 2,
        user: "admin_demo",
        status: "success",
        action: "UPDATE",
        model: "Order",
        context: "Cập nhật trạng thái đơn hàng ASH-2026-002 sang DELIVERED (Đã giao hàng)",
        details: { order_id: 2, status: "DELIVERED", payment_status: "PAID" },
        timestamp: "2026-10-22 16:30:25"
    },
    {
        id: 3,
        user: "nguyen_quanly",
        status: "success",
        action: "CREATE",
        model: "Order",
        context: "Khách hàng Nguyễn Văn An tạo thành công đơn hàng mới #ASH-2026-001",
        details: { order_number: "ASH-2026-001", total: 1050000 },
        timestamp: "2026-10-22 15:12:00"
    },
    {
        id: 4,
        user: "pham_thukho",
        status: "success",
        action: "UPDATE",
        model: "Stock",
        context: "Nhập thêm 50 sản phẩm Áo Polo Cotton Pima vào Kho Tổng Miền Nam",
        details: { stock_id: 1, product_id: 2, added_quantity: 50 },
        timestamp: "2026-10-22 14:05:40"
    },
    {
        id: 5,
        user: "admin_demo",
        status: "success",
        action: "CREATE",
        model: "Category",
        context: "Tạo mới phân loại danh mục 'Đầm Dạ Hội & Váy'",
        details: { category_id: 21, parent: 2 },
        timestamp: "2026-10-22 11:50:18"
    },
    {
        id: 6,
        user: "le_banhang",
        status: "success",
        action: "CREATE",
        model: "Customer",
        context: "Đăng ký thông tin khách hàng VIP mới 'Trần Thị Thu Hương'",
        details: { customer_id: 2, phone: "0912345678" },
        timestamp: "2026-10-22 10:20:00"
    },
    {
        id: 7,
        user: "admin_demo",
        status: "success",
        action: "UPDATE",
        model: "Store",
        context: "Cập nhật giờ hoạt động và hotline Showroom Ashion Flagship Quận 1",
        details: { store_id: 1, rating: 4.9 },
        timestamp: "2026-10-22 09:15:30"
    },
    {
        id: 8,
        user: "admin_demo",
        status: "failed",
        action: "DELETE",
        model: "User",
        context: "Cảnh báo bảo mật: Không thể xóa tài khoản Quản trị viên chính",
        details: { error: "Permission denied for superuser" },
        timestamp: "2026-10-22 08:30:12"
    }
];
