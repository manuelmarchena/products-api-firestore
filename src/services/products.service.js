import {
    getAllProductsRepository,
    getProductByIdRepository,
} from '../repositories/products.repository.js';

export const getAllProductsService = async() => {
    return await getAllProductsRepository()

};

export const getProductByIdService = async(id) => {
    return await getProductByIdRepository(id)
}