import {
    getAllProductsService,
    getProductByIdService,
    createProductService,
    deleteProductService,
} from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
    try {
        const products = await getAllProductsService();

        return res.json({
            data: products,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Error getting products',
            error: error.message,
        });
    }
};

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await getProductByIdService(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found',
            });
        }

        return res.json({
            data: product,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Error getting product',
            error: error.message,
        });
    }
};

export const createProduct = async (req, res) => {
    try {
        const result = await createProductService(req.body);

        if (result.error) {
            return res.status(400).json({
                message: result.error,
            });
        }

        return res.status(201).json({
            data: result.data,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Error creating product',
            error: error.message,
        });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const result = await deleteProductService(req.params.id);

        if (result.error) {
            return res.status(404).json({
                message: result.error,
            });
        }

        return res.status(200).json({
            data: result.data,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Error deleting product',
            error: error.message,
        });
    }
};