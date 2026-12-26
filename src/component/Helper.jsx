const SHIPPING_TOKEN = 'demo-shipping-token';
const SHOP_ID = 5512583;

const DISTRICTS_BY_PROVINCE = {
    101: [
        { DistrictID: 1011, ProvinceID: 101, DistrictName: 'Manhattan' },
        { DistrictID: 1012, ProvinceID: 101, DistrictName: 'Brooklyn' },
        { DistrictID: 1013, ProvinceID: 101, DistrictName: 'Queens' },
    ],
    102: [
        { DistrictID: 1021, ProvinceID: 102, DistrictName: 'Los Angeles' },
        { DistrictID: 1022, ProvinceID: 102, DistrictName: 'San Francisco' },
        { DistrictID: 1023, ProvinceID: 102, DistrictName: 'San Diego' },
    ],
    103: [
        { DistrictID: 1031, ProvinceID: 103, DistrictName: 'Chicago Downtown' },
        { DistrictID: 1032, ProvinceID: 103, DistrictName: 'Lincoln Park' },
    ],
    104: [
        { DistrictID: 1041, ProvinceID: 104, DistrictName: 'Austin Metro' },
        { DistrictID: 1042, ProvinceID: 104, DistrictName: 'Dallas Central' },
    ],
    105: [
        { DistrictID: 1051, ProvinceID: 105, DistrictName: 'Miami Beach' },
        { DistrictID: 1052, ProvinceID: 105, DistrictName: 'Orlando Central' },
    ],
    106: [
        { DistrictID: 1061, ProvinceID: 106, DistrictName: 'Seattle Downtown' },
        { DistrictID: 1062, ProvinceID: 106, DistrictName: 'Bellevue' },
    ],
    107: [
        { DistrictID: 1071, ProvinceID: 107, DistrictName: 'Boston Back Bay' },
        { DistrictID: 1072, ProvinceID: 107, DistrictName: 'Cambridge' },
    ],
    108: [
        { DistrictID: 1081, ProvinceID: 108, DistrictName: 'Midtown Atlanta' },
        { DistrictID: 1082, ProvinceID: 108, DistrictName: 'Buckhead' },
    ],
    109: [
        { DistrictID: 1091, ProvinceID: 109, DistrictName: 'Denver LoDo' },
        { DistrictID: 1092, ProvinceID: 109, DistrictName: 'Boulder' },
    ],
    110: [
        { DistrictID: 1101, ProvinceID: 110, DistrictName: 'Center City Philadelphia' },
        { DistrictID: 1102, ProvinceID: 110, DistrictName: 'Pittsburgh Downtown' },
    ],
};

const WARDS_BY_DISTRICT = {
    1011: [
        { WardCode: 'NY10001', DistrictID: 1011, WardName: 'Midtown' },
        { WardCode: 'NY10012', DistrictID: 1011, WardName: 'SoHo' },
        { WardCode: 'NY10021', DistrictID: 1011, WardName: 'Upper East Side' },
    ],
    1012: [
        { WardCode: 'NY11201', DistrictID: 1012, WardName: 'Brooklyn Heights' },
        { WardCode: 'NY11211', DistrictID: 1012, WardName: 'Williamsburg' },
    ],
    1013: [
        { WardCode: 'NY11101', DistrictID: 1013, WardName: 'Long Island City' },
        { WardCode: 'NY11102', DistrictID: 1013, WardName: 'Astoria' },
    ],
    1021: [
        { WardCode: 'CA90210', DistrictID: 1021, WardName: 'Beverly Hills' },
        { WardCode: 'CA90012', DistrictID: 1021, WardName: 'Downtown LA' },
        { WardCode: 'CA90401', DistrictID: 1021, WardName: 'Santa Monica' },
    ],
    1022: [
        { WardCode: 'CA94102', DistrictID: 1022, WardName: 'Union Square' },
        { WardCode: 'CA94107', DistrictID: 1022, WardName: 'SoMa' },
    ],
    1023: [
        { WardCode: 'CA92101', DistrictID: 1023, WardName: 'Gaslamp Quarter' },
        { WardCode: 'CA92037', DistrictID: 1023, WardName: 'La Jolla' },
    ],
    1031: [
        { WardCode: 'IL60601', DistrictID: 1031, WardName: 'The Loop' },
        { WardCode: 'IL60611', DistrictID: 1031, WardName: 'Magnificent Mile' },
    ],
    1032: [
        { WardCode: 'IL60614', DistrictID: 1032, WardName: 'Old Town' },
    ],
    1041: [
        { WardCode: 'TX78701', DistrictID: 1041, WardName: 'Downtown Austin' },
        { WardCode: 'TX78704', DistrictID: 1041, WardName: 'South Congress' },
    ],
    1042: [
        { WardCode: 'TX75201', DistrictID: 1042, WardName: 'Arts District' },
    ],
    1051: [
        { WardCode: 'FL33139', DistrictID: 1051, WardName: 'South Beach' },
        { WardCode: 'FL33131', DistrictID: 1051, WardName: 'Brickell' },
    ],
    1052: [
        { WardCode: 'FL32801', DistrictID: 1052, WardName: 'Lake Eola' },
    ],
    1061: [
        { WardCode: 'WA98101', DistrictID: 1061, WardName: 'Pike Place' },
        { WardCode: 'WA98109', DistrictID: 1061, WardName: 'South Lake Union' },
    ],
    1062: [
        { WardCode: 'WA98004', DistrictID: 1062, WardName: 'Downtown Bellevue' },
    ],
    1071: [
        { WardCode: 'MA02116', DistrictID: 1071, WardName: 'Newbury Street' },
    ],
    1072: [
        { WardCode: 'MA02138', DistrictID: 1072, WardName: 'Harvard Square' },
    ],
    1081: [
        { WardCode: 'GA30309', DistrictID: 1081, WardName: 'Peachtree Corridor' },
    ],
    1082: [
        { WardCode: 'GA30305', DistrictID: 1082, WardName: 'Buckhead Village' },
    ],
    1091: [
        { WardCode: 'CO80202', DistrictID: 1091, WardName: 'Union Station' },
    ],
    1092: [
        { WardCode: 'CO80302', DistrictID: 1092, WardName: 'Pearl Street' },
    ],
    1101: [
        { WardCode: 'PA19103', DistrictID: 1101, WardName: 'Rittenhouse Square' },
    ],
    1102: [
        { WardCode: 'PA15222', DistrictID: 1102, WardName: 'Cultural District' },
    ],
};

async function getDistrictInformation(province_id) {
    const id = parseInt(province_id, 10);
    return DISTRICTS_BY_PROVINCE[id] || [];
}

async function getWardInformation(district_id) {
    const id = parseInt(district_id, 10);
    return WARDS_BY_DISTRICT[id] || [];
}

async function getAvailableService() {
    return [
        { service_id: 1, short_name: 'Standard Shipping', fee: 10 },
        { service_id: 2, short_name: 'Express Shipping', fee: 25 },
    ];
}

export { getDistrictInformation, getWardInformation, getAvailableService, SHIPPING_TOKEN, SHOP_ID };
