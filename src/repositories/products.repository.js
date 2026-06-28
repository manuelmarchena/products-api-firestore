const products = [
    {
        id: '1',
        title: 'Mechanical Keyboard',
        price: 120,
        category: 'electronics',
    },
    {
        id: '2',
        title: 'Wireless Mouse',
        price: 45,
        category: 'electronics',
    },
    {
        id: '3',
        title: 'Notebook',
        price: 10,
        category: 'stationery',
    },
];

export const getAllProductsRepository = async () => {
    return products;
};

export const getProductByIdRepository = async (id) => {
    return products.find((product) => product.id === id) || null;
};

export const createProductRepository = async (productData) => {
    const id = String(products.length + 1);
    
    const newProduct = {
        id,
        ...productData,
    };

    products.push(newProduct);

    return newProduct;
};