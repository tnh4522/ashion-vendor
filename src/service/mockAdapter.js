// src/service/mockAdapter.js
import {
    INITIAL_CATEGORIES,
    INITIAL_BRANDS,
    INITIAL_STOCKS,
    INITIAL_PRODUCTS,
    INITIAL_CUSTOMERS,
    INITIAL_ORDERS,
    INITIAL_STORES,
    INITIAL_USERS,
    INITIAL_ROLES,
    INITIAL_PERMISSIONS,
    INITIAL_ACTIVITIES
} from './mockData.js';

const STORAGE_KEY = 'ashion_mock_db_v2';

// Lấy hoặc khởi tạo DB trong localStorage
function getDB() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.warn('Could not read from localStorage, using memory DB', e);
    }

    const defaultDB = {
        categories: [...INITIAL_CATEGORIES],
        brands: [...INITIAL_BRANDS],
        stocks: [...INITIAL_STOCKS],
        products: [...INITIAL_PRODUCTS],
        customers: [...INITIAL_CUSTOMERS],
        orders: [...INITIAL_ORDERS],
        stores: [...INITIAL_STORES],
        users: [...INITIAL_USERS],
        roles: [...INITIAL_ROLES],
        permissions: [...INITIAL_PERMISSIONS],
        activities: [...INITIAL_ACTIVITIES],
    };
    saveDB(defaultDB);
    return defaultDB;
}

function saveDB(db) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
        console.warn('Could not save to localStorage', e);
    }
}

// Giả lập độ trễ mạng nhỏ để spinner Antd chạy tự nhiên
const delay = (ms = 120) => new Promise(resolve => setTimeout(resolve, ms));

function parseFormDataOrJSON(data) {
    if (!data) return {};
    if (data instanceof FormData) {
        const result = {};
        for (let [key, val] of data.entries()) {
            if (key === 'images' || key === 'data') {
                try {
                    result[key] = JSON.parse(val);
                } catch {
                    result[key] = val;
                }
            } else {
                result[key] = val;
            }
        }
        return result;
    }
    if (typeof data === 'string') {
        try {
            return JSON.parse(data);
        } catch {
            return {};
        }
    }
    return data;
}

export async function mockAxiosAdapter(config) {
    await delay(100);

    const db = getDB();
    const method = (config.method || 'get').toLowerCase();
    let url = config.url || '';

    // Bỏ tiền tố baseURL nếu có
    url = url.replace(/^https?:\/\/[^\/]+\/api\//, '');
    url = url.replace(/^\/?api\//, '');
    url = url.replace(/^\//, '');

    // Tách path và query string
    const [pathPart, queryPart] = url.split('?');
    const path = pathPart.replace(/\/$/, ''); // bỏ trailing slash

    const queryParams = new URLSearchParams(queryPart || '');
    if (config.params) {
        Object.entries(config.params).forEach(([k, v]) => {
            if (v !== undefined && v !== null) {
                queryParams.set(k, v);
            }
        });
    }

    const reqData = parseFormDataOrJSON(config.data);

    let responseData = null;
    let statusCode = 200;

    // ==========================================
    // 1. ME & ACCOUNT & MY STORE
    // ==========================================
    if (path === 'me' || path === 'me/store') {
        if (path === 'me') {
            const adminUser = db.users[0] || INITIAL_USERS[0];
            responseData = {
                ...adminUser,
                access: "demo_access_token",
                refresh: "demo_refresh_token",
                scope: ["*"]
            };
        } else if (path === 'me/store') {
            const store = { ...(db.stores[0] || INITIAL_STORES[0]) };
            if (typeof store.address === 'object' && store.address !== null) {
                store.address = JSON.stringify(store.address);
            }
            responseData = store;
        }
    }

    // ==========================================
    // 2. PRODUCTS
    // ==========================================
    else if (path === 'product/list') {
        let list = [...db.products];
        const search = queryParams.get('searchName') || queryParams.get('search') || '';
        const isFeatured = queryParams.get('is_featured');
        const status = queryParams.get('filterStatus') || queryParams.get('status');
        const categoriesFilter = queryParams.getAll('searchCategories') || [];
        const page = parseInt(queryParams.get('page') || '1', 10);
        const pageSize = parseInt(queryParams.get('pageSize') || queryParams.get('page_size') || '10', 10);

        if (search) {
            const q = search.toLowerCase();
            list = list.filter(p => p.name.toLowerCase().includes(q) || (p.description && p.description.toLowerCase().includes(q)));
        }
        if (isFeatured === 'true') {
            list = list.filter(p => p.is_featured);
        }
        if (status) {
            list = list.filter(p => p.status === status);
        }
        if (categoriesFilter.length > 0) {
            list = list.filter(p => categoriesFilter.includes(String(p.category)));
        }

        const count = list.length;
        const startIndex = (page - 1) * pageSize;
        const results = list.slice(startIndex, startIndex + pageSize);

        responseData = {
            count,
            next: null,
            previous: null,
            results
        };
    }
    else if (path === 'product/recommendations') {
        responseData = {
            count: 4,
            results: db.products.slice(0, 4).map(p => ({
                id: p.id,
                name: p.name,
                current_price: p.price,
                recommended_discount: "15%",
                suggested_price: Math.round(p.price * 0.85),
                reason: "Mặt hàng bán chạy theo mùa, áp dụng ưu đãi để tăng 30% doanh thu",
                image: p.images?.[0]?.image || ""
            }))
        };
    }
    else if (path === 'product/create' && method === 'post') {
        const newProduct = {
            id: Date.now(),
            name: reqData.name || "Sản phẩm mới",
            slug: reqData.slug || "san-pham-moi",
            category: parseInt(reqData.category || '1', 10),
            brand: parseInt(reqData.brand || '1', 10),
            brand_name: "Ashion Signature",
            price: parseFloat(reqData.price || '0'),
            original_price: parseFloat(reqData.original_price || reqData.price || '0'),
            stock: parseInt(reqData.stock || '50', 10),
            status: reqData.status || "ACTIVE",
            is_featured: reqData.is_featured === true || reqData.is_featured === 'true',
            description: reqData.description || "",
            images: [
                { id: Date.now(), image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop&q=80" }
            ],
            stock_variants: [],
            created_at: new Date().toISOString()
        };
        db.products.unshift(newProduct);
        saveDB(db);
        responseData = newProduct;
        statusCode = 201;
    }
    else if (path.startsWith('product/detail/')) {
        const id = parseInt(path.replace('product/detail/', ''), 10);
        const idx = db.products.findIndex(p => p.id === id);

        if (method === 'get') {
            responseData = idx !== -1 ? db.products[idx] : db.products[0];
        } else if (method === 'put' || method === 'patch') {
            if (idx !== -1) {
                db.products[idx] = { ...db.products[idx], ...reqData };
                saveDB(db);
                responseData = db.products[idx];
            } else {
                responseData = reqData;
            }
        } else if (method === 'delete') {
            if (idx !== -1) {
                db.products.splice(idx, 1);
                saveDB(db);
            }
            responseData = { message: "Deleted successfully" };
        }
    }
    else if (path === 'product/generate-image' && method === 'post') {
        responseData = {
            image_url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
            message: "Hình ảnh thời trang AI đã được tạo thành công!"
        };
    }
    else if (path === 'search/image-search' && method === 'post') {
        responseData = {
            results: db.products.slice(0, 4)
        };
    }
    else if (path === 'product/update_stock_variants' || path.startsWith('product/stock-variants/')) {
        responseData = { message: "Variants updated successfully" };
    }

    // ==========================================
    // 3. CATEGORIES
    // ==========================================
    else if (path === 'categories') {
        let list = [...db.categories];
        const withoutParent = queryParams.get('without_parent');
        const sortBy = queryParams.get('sort_by');
        const order = queryParams.get('order');

        if (withoutParent === 'true') {
            list = list.filter(c => c.is_root || !c.parent);
        }

        if (sortBy === 'name') {
            list.sort((a, b) => order === 'desc' ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name));
        }

        responseData = {
            count: list.length,
            next: null,
            previous: null,
            results: list
        };
    }
    else if (path === 'categories/leaf-with-parent') {
        const subCats = db.categories.filter(c => !c.is_root && c.parent);
        responseData = subCats.map(c => {
            const parent = db.categories.find(p => p.id === c.parent);
            return {
                ...c,
                parent_name: parent ? parent.name : "",
                display_name: `${parent ? parent.name + ' > ' : ''}${c.name}`
            };
        });
    }
    else if (path === 'categories/check-name') {
        const name = queryParams.get('name') || '';
        const exists = db.categories.some(c => c.name.toLowerCase() === name.toLowerCase());
        responseData = { exists };
    }
    else if (path === 'categories/create' && method === 'post') {
        const newCat = {
            id: Date.now(),
            name: reqData.name || "Danh mục mới",
            slug: reqData.slug || "danh-muc-moi",
            is_active: reqData.is_active !== undefined ? reqData.is_active : true,
            is_root: !reqData.parent,
            parent: reqData.parent ? parseInt(reqData.parent, 10) : null,
            subcategory_count: 0,
            image: reqData.image || "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop&q=80",
            sort_order: db.categories.length + 1
        };
        db.categories.push(newCat);
        saveDB(db);
        responseData = newCat;
        statusCode = 201;
    }
    else if (path === 'categories/update-active' && method === 'post') {
        const ids = reqData.ids || [];
        const isActive = reqData.is_active;
        db.categories.forEach(c => {
            if (ids.includes(c.id)) {
                c.is_active = isActive;
            }
        });
        saveDB(db);
        responseData = { message: "Updated categories active state" };
    }
    else if (path === 'categories/delete' && method === 'post') {
        const ids = reqData.ids || [];
        db.categories = db.categories.filter(c => !ids.includes(c.id));
        saveDB(db);
        responseData = { message: "Categories deleted" };
    }
    else if (path === 'categories/export-selected' && method === 'post') {
        const ids = reqData.ids || [];
        responseData = db.categories.filter(c => ids.includes(c.id));
    }
    else if (path.match(/^categories\/\d+\/products$/)) {
        const catId = parseInt(path.split('/')[1], 10);
        const prods = db.products.filter(p => p.category === catId || p.category === 11 || p.category === 12);
        responseData = prods.length > 0 ? prods : db.products.slice(0, 4);
    }
    else if (path.match(/^categories\/\d+\/sub-categories$/)) {
        const parentId = parseInt(path.split('/')[1], 10);
        responseData = db.categories.filter(c => c.parent === parentId);
    }
    else if (path.match(/^categories\/\d+\/sub-categories\/create$/) && method === 'post') {
        const parentId = parseInt(path.split('/')[1], 10);
        const newSub = {
            id: Date.now(),
            name: reqData.name || "Danh mục con",
            slug: reqData.slug || "danh-muc-con",
            is_active: true,
            is_root: false,
            parent: parentId,
            subcategory_count: 0,
            image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&auto=format&fit=crop&q=80"
        };
        db.categories.push(newSub);
        saveDB(db);
        responseData = newSub;
    }
    else if (path.match(/^categories\/\d+$/)) {
        const id = parseInt(path.split('/')[1], 10);
        const cat = db.categories.find(c => c.id === id) || db.categories[0];
        responseData = cat;
    }
    else if (path.match(/^categories\/\d+\/update$/) && method === 'put') {
        const id = parseInt(path.split('/')[1], 10);
        const idx = db.categories.findIndex(c => c.id === id);
        if (idx !== -1) {
            db.categories[idx] = { ...db.categories[idx], ...reqData };
            saveDB(db);
            responseData = db.categories[idx];
        } else {
            responseData = reqData;
        }
    }

    // ==========================================
    // 4. CUSTOMERS
    // ==========================================
    else if (path === 'customer/list') {
        let list = [...db.customers];
        const search = queryParams.get('search') || '';
        const page = parseInt(queryParams.get('page') || '1', 10);
        const pageSize = parseInt(queryParams.get('page_size') || '10', 10);

        if (search) {
            const q = search.toLowerCase();
            list = list.filter(c =>
                c.first_name.toLowerCase().includes(q) ||
                c.last_name.toLowerCase().includes(q) ||
                c.email.toLowerCase().includes(q) ||
                c.phone_number.includes(q)
            );
        }

        const count = list.length;
        const startIndex = (page - 1) * pageSize;
        const results = list.slice(startIndex, startIndex + pageSize);

        responseData = {
            count,
            next: null,
            previous: null,
            results
        };
    }
    else if (path === 'customer/create' && method === 'post') {
        const newCust = {
            id: Date.now(),
            first_name: reqData.first_name || "Khách hàng",
            last_name: reqData.last_name || "Mới",
            email: reqData.email || "customer@example.com",
            phone_number: reqData.phone_number || "0900000000",
            gender: reqData.gender || "male",
            date_of_birth: reqData.date_of_birth || "1995-01-01",
            address: reqData.address || {
                province: "79",
                district: "760",
                ward: "26734",
                street: "123 Đường Thời Trang, TP.HCM"
            },
            city: reqData.city || "Hồ Chí Minh",
            country: "Việt Nam",
            total_orders: 0,
            total_spent: 0,
            created_at: new Date().toISOString()
        };
        db.customers.unshift(newCust);
        saveDB(db);
        responseData = newCust;
        statusCode = 201;
    }
    else if (path.startsWith('customer/detail/')) {
        const id = parseInt(path.replace('customer/detail/', ''), 10);
        const idx = db.customers.findIndex(c => c.id === id);

        if (method === 'get') {
            responseData = idx !== -1 ? db.customers[idx] : db.customers[0];
        } else if (method === 'put') {
            if (idx !== -1) {
                db.customers[idx] = { ...db.customers[idx], ...reqData };
                saveDB(db);
                responseData = db.customers[idx];
            } else {
                responseData = reqData;
            }
        } else if (method === 'delete') {
            if (idx !== -1) {
                db.customers.splice(idx, 1);
                saveDB(db);
            }
            responseData = { message: "Customer deleted successfully" };
        }
    }

    // ==========================================
    // 5. ORDERS
    // ==========================================
    else if (path === 'orders/list') {
        let list = [...db.orders];
        const search = queryParams.get('search') || '';
        const page = parseInt(queryParams.get('page') || '1', 10);
        const pageSize = parseInt(queryParams.get('page_size') || '10', 10);

        if (search) {
            const q = search.toLowerCase();
            list = list.filter(o =>
                o.order_number.toLowerCase().includes(q) ||
                o.customer_name.toLowerCase().includes(q)
            );
        }

        const count = list.length;
        const startIndex = (page - 1) * pageSize;
        const results = list.slice(startIndex, startIndex + pageSize);

        responseData = {
            count,
            next: null,
            previous: null,
            results
        };
    }
    else if (path.startsWith('orders/customer/')) {
        const customerId = parseInt(path.replace('orders/customer/', ''), 10);
        responseData = db.orders.filter(o => o.customer === customerId);
    }
    else if (path === 'orders/create' && method === 'post') {
        const newOrder = {
            id: Date.now(),
            order_number: `ASH-2026-${String(db.orders.length + 1).padStart(3, '0')}`,
            customer: reqData.customer || 1,
            customer_name: reqData.customer_name || "Nguyễn Văn An",
            subtotal_price: reqData.subtotal_price || 850000,
            shipping_cost: reqData.shipping_cost || 30000,
            discount_amount: reqData.discount_amount || 0,
            tax_amount: 0,
            total_price: reqData.total_price || 880000,
            shipping_method: reqData.shipping_method || "Standard",
            payment_method: reqData.payment_method || "COD",
            payment_status: reqData.payment_status || "UNPAID",
            status: reqData.status || "PENDING",
            note: reqData.note || "",
            shipping_address: reqData.shipping_address || "Địa chỉ giao hàng",
            billing_address: reqData.billing_address || "Địa chỉ thanh toán",
            items: reqData.items || [
                { id: 1, product: 1, quantity: 1, price: 650000, size: "M", color: "Trắng" }
            ],
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };
        db.orders.unshift(newOrder);
        saveDB(db);
        responseData = newOrder;
        statusCode = 201;
    }
    else if (path.startsWith('orders/detail/')) {
        const id = parseInt(path.replace('orders/detail/', ''), 10);
        const idx = db.orders.findIndex(o => o.id === id);

        if (method === 'get') {
            responseData = idx !== -1 ? db.orders[idx] : db.orders[0];
        } else if (method === 'patch' || method === 'put') {
            if (idx !== -1) {
                db.orders[idx] = { ...db.orders[idx], ...reqData, updated_at: new Date().toISOString() };
                saveDB(db);
                responseData = db.orders[idx];
            } else {
                responseData = reqData;
            }
        } else if (method === 'delete') {
            if (idx !== -1) {
                db.orders.splice(idx, 1);
                saveDB(db);
            }
            responseData = { message: "Order deleted" };
        }
    }

    // ==========================================
    // 6. STOCKS
    // ==========================================
    else if (path === 'stocks') {
        const search = queryParams.get('search') || '';
        let list = [...db.stocks];
        if (search) {
            const q = search.toLowerCase();
            list = list.filter(s => s.name.toLowerCase().includes(q) || s.location.toLowerCase().includes(q));
        }
        responseData = {
            count: list.length,
            next: null,
            previous: null,
            results: list
        };
    }
    else if (path.match(/^stocks\/\d+\/products$/)) {
        const stockId = parseInt(path.split('/')[1], 10);
        // Trả về danh sách sản phẩm nằm trong kho này
        const results = db.products.map(p => ({
            id: p.id,
            product: p
        }));
        responseData = { count: results.length, results };
    }
    else if (path === 'stocks/create' && method === 'post') {
        const newStock = {
            id: Date.now(),
            name: reqData.name || "Kho hàng mới",
            description: reqData.description || "",
            location: reqData.location || "TP. Hồ Chí Minh"
        };
        db.stocks.push(newStock);
        saveDB(db);
        responseData = newStock;
        statusCode = 201;
    }
    else if (path.startsWith('stocks/')) {
        const id = parseInt(path.replace('stocks/', ''), 10);
        const idx = db.stocks.findIndex(s => s.id === id);

        if (method === 'get') {
            responseData = idx !== -1 ? db.stocks[idx] : db.stocks[0];
        } else if (method === 'put') {
            if (idx !== -1) {
                db.stocks[idx] = { ...db.stocks[idx], ...reqData };
                saveDB(db);
                responseData = db.stocks[idx];
            } else {
                responseData = reqData;
            }
        } else if (method === 'delete') {
            if (idx !== -1) {
                db.stocks.splice(idx, 1);
                saveDB(db);
            }
            responseData = { message: "Stock deleted" };
        }
    }

    // ==========================================
    // 7. BRANDS
    // ==========================================
    else if (path === 'brand/list') {
        const search = queryParams.get('search') || '';
        let list = [...db.brands];
        if (search) {
            const q = search.toLowerCase();
            list = list.filter(b => b.brand_name.toLowerCase().includes(q));
        }
        responseData = {
            count: list.length,
            next: null,
            previous: null,
            results: list
        };
    }
    else if (path === 'brand/create' && method === 'post') {
        const newBrand = {
            id: Date.now(),
            brand_name: reqData.brand_name || "Brand mới",
            brand_description: reqData.brand_description || "",
            website: reqData.website || "https://example.com",
            brand_logo: "https://images.unsplash.com/photo-1544441893-675973e31985?w=200&auto=format&fit=crop&q=80"
        };
        db.brands.push(newBrand);
        saveDB(db);
        responseData = newBrand;
        statusCode = 201;
    }
    else if (path.startsWith('brands/')) {
        const id = parseInt(path.replace('brands/', ''), 10);
        const idx = db.brands.findIndex(b => b.id === id);

        if (method === 'get') {
            responseData = idx !== -1 ? db.brands[idx] : db.brands[0];
        } else if (method === 'put') {
            if (idx !== -1) {
                db.brands[idx] = { ...db.brands[idx], ...reqData };
                saveDB(db);
                responseData = db.brands[idx];
            } else {
                responseData = reqData;
            }
        } else if (method === 'delete') {
            if (idx !== -1) {
                db.brands.splice(idx, 1);
                saveDB(db);
            }
            responseData = { message: "Brand deleted" };
        }
    }

    // ==========================================
    // 8. STORES
    // ==========================================
    else if (path === 'stores') {
        responseData = {
            count: db.stores.length,
            next: null,
            previous: null,
            results: db.stores
        };
    }
    else if (path === 'stores/create' && method === 'post') {
        const newStore = {
            id: Date.now(),
            store_name: reqData.store_name || "Showroom Ashion Mới",
            store_description: reqData.store_description || "",
            address: reqData.address || "123 Đường Thời Trang",
            city: reqData.city || "Hồ Chí Minh",
            state: reqData.state || "Quận 1",
            country: "Việt Nam",
            zip_code: "700000",
            policies: "Chính sách chuẩn Ashion",
            return_policy: "Đổi trả 14 ngày",
            shipping_policy: "Giao hỏa tốc",
            total_sales: "0đ",
            joined_date: new Date().toISOString().split('T')[0],
            is_verified: true,
            seller_rating: 5.0,
            phone_number: reqData.phone_number || "02838000000",
            email: reqData.email || "store@ashion.com",
            store_logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&auto=format&fit=crop&q=80"
        };
        db.stores.push(newStore);
        saveDB(db);
        responseData = newStore;
        statusCode = 201;
    }
    else if (path.startsWith('stores/')) {
        const id = parseInt(path.replace('stores/', ''), 10);
        const idx = db.stores.findIndex(s => s.id === id);

        if (method === 'get') {
            responseData = idx !== -1 ? db.stores[idx] : db.stores[0];
        } else if (method === 'put') {
            if (idx !== -1) {
                db.stores[idx] = { ...db.stores[idx], ...reqData };
                saveDB(db);
                responseData = db.stores[idx];
            } else {
                responseData = reqData;
            }
        } else if (method === 'delete') {
            if (idx !== -1) {
                db.stores.splice(idx, 1);
                saveDB(db);
            }
            responseData = { message: "Store deleted" };
        }
    }

    // ==========================================
    // 9. USERS, ROLES, PERMISSIONS
    // ==========================================
    else if (path === 'users') {
        const role = queryParams.get('role');
        const search = queryParams.get('search') || '';
        let list = [...db.users];

        if (role) {
            list = list.filter(u => u.role === role);
        }
        if (search) {
            const q = search.toLowerCase();
            list = list.filter(u => u.username.toLowerCase().includes(q) || u.first_name.toLowerCase().includes(q));
        }

        responseData = {
            count: list.length,
            next: null,
            previous: null,
            results: list
        };
    }
    else if (path === 'create-user' && method === 'post') {
        const newUser = {
            id: Date.now(),
            username: reqData.username || "nhanvien_moi",
            email: reqData.email || "staff@ashion.com",
            first_name: reqData.first_name || "Nhân viên",
            last_name: reqData.last_name || "Mới",
            phone_number: reqData.phone_number || "0911222333",
            role: reqData.role || "STAFF",
            is_active: true,
            date_of_birth: "1997-01-01",
            gender: "male",
            bio: "Nhân viên hệ thống",
            profile_picture: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80"
        };
        db.users.push(newUser);
        saveDB(db);
        responseData = newUser;
        statusCode = 201;
    }
    else if (path.startsWith('user/')) {
        const id = parseInt(path.replace('user/', ''), 10);
        const idx = db.users.findIndex(u => u.id === id);

        if (method === 'get') {
            responseData = idx !== -1 ? db.users[idx] : db.users[0];
        } else if (method === 'put') {
            if (idx !== -1) {
                db.users[idx] = { ...db.users[idx], ...reqData };
                saveDB(db);
                responseData = db.users[idx];
            } else {
                responseData = reqData;
            }
        } else if (method === 'delete') {
            if (idx !== -1) {
                db.users.splice(idx, 1);
                saveDB(db);
            }
            responseData = { message: "User deleted" };
        }
    }
    else if (path === 'roles') {
        responseData = {
            count: db.roles.length,
            next: null,
            previous: null,
            results: db.roles
        };
    }
    else if (path === 'permissions') {
        responseData = {
            count: db.permissions.length,
            next: null,
            previous: null,
            results: db.permissions
        };
    }
    else if (path.startsWith('permissions/user/')) {
        responseData = db.permissions;
    }

    // ==========================================
    // 10. ACTIVITY LOGS
    // ==========================================
    else if (path.startsWith('activity/detail/')) {
        const id = parseInt(path.replace('activity/detail/', ''), 10);
        const log = db.activities.find(a => a.id === id) || db.activities[0];
        responseData = log;
    }
    else if (path === 'activity/create' && method === 'post') {
        const newLog = {
            id: Date.now(),
            user: reqData.user || "admin_demo",
            status: reqData.status || "success",
            action: reqData.action || "CREATE",
            model: reqData.model || "General",
            context: reqData.context || "Hành động hệ thống",
            details: reqData.data || {},
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
        };
        db.activities.unshift(newLog);
        saveDB(db);
        responseData = newLog;
    }

    // ==========================================
    // 11. ADDRESS
    // ==========================================
    else if (path === 'address/create' && method === 'post') {
        responseData = {
            id: Date.now(),
            ...reqData,
            message: "Address created successfully"
        };
        statusCode = 201;
    }
    else if (path.startsWith('address/detail/')) {
        responseData = {
            id: 1,
            street: "123 Đường Thời Trang, Bến Nghé",
            city: "Hồ Chí Minh",
            province: "79",
            district: "760",
            ward: "26734",
            ...reqData
        };
    }

    // ==========================================
    // FALLBACK CHUNG CHO MỌI ROUTE KHÁC
    // ==========================================
    if (responseData === null) {
        responseData = {
            count: 0,
            results: [],
            message: "Mock response OK"
        };
    }

    return {
        data: responseData,
        status: statusCode,
        statusText: "OK",
        headers: { 'content-type': 'application/json' },
        config,
        request: {}
    };
}
