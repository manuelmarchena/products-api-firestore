import {
    getAllProductsService,
    getProductByIdService,
    createProductService,
    deleteProductService,
} from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
    const products = await getAllProductsService();

    res.json({
        data: products,
    });
};

export const getProductById = async (req, res) => {
    const { id } = req.params;

    const product = await getProductByIdService(id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found',
        });
    }

    res.json({
        data: product,
    });
};

export const createProduct = async (req, res) => {
    const result = await createProductService(req.body);
    if (result.error) {
        return res.status(400).json({
            message: result.error,
        });
    }

    return res.status(201).json({
        data: result.data,
    });
};

export const deleteProduct = async (req, res) => {
    const result = await deleteProductService(req.params.id);
    if (result.error) {
        return res.status(404).json({
            message: result.error,
        });
    }

    return res.status(200).json({
        data: result.data,
    });
}
