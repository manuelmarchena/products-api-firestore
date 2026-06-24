import {
    getAllProductsService,
    getProductByIdService,
} from '../services/products.service.js';

export const getAllProducts = async(req, res) => {
    const products = await getAllProductsService();

    res.json({
        data: products,
    });
};

export const getProductById = async(req, res) => {
    const { id } = req.params;

    const product = await getProductByIdService(id);

    if(!product) {
        return res.status(404).json({
            message: 'Product not found',
        });
    }

    res.json({
        data: product,
    });
};