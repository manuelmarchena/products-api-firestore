import {
    getAllProductsRepository,
    getProductByIdRepository,
    createProductRepository,
    deleteProductRepository,
    findProductByTitleAndCategoryRepository,
} from '../repositories/products.repository.js';

export const getAllProductsService = async () => {
    return await getAllProductsRepository();
};

export const getProductByIdService = async (id) => {
    return await getProductByIdRepository(id);
};

export const createProductService = async (productData) => {
    const { title, price, category } = productData;

    if (!title || price === undefined || !category) {
        return {
            error: 'Title, price and category are required',
        };
    }

    const numericPrice = Number(price);

    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
        return {
            error: 'Price must be greater than 0',
        };
    }

    const cleanProductData = {
        title: title.trim(),
        price: numericPrice,
        category: category.trim(),
    };

    const existingProduct = await findProductByTitleAndCategoryRepository(
        cleanProductData.title,
        cleanProductData.category
    );

    if (existingProduct) {
        return {
            error: 'Product already exists',
        };
    }

    const createdProduct = await createProductRepository(cleanProductData);

    return {
        data: createdProduct,
    };
};

export const deleteProductService = async (id) => {
    if (!id) {
        return {
            error: 'Product id is required',
        };
    }

    const deletedProduct = await deleteProductRepository(id);

    if (deletedProduct === null) {
        return {
            error: 'Product not found',
        };
    }

    return {
        data: deletedProduct,
    };
};