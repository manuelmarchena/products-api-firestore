import {
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    deleteDoc,
    query,
    where,
} from 'firebase/firestore/lite';
import { db } from '../config/firebase.config.js';
const PRODUCTS_COLLECTION = 'products';

export const getAllProductsRepository = async () => {
    const productsSnapshot = await getDocs(collection(db, PRODUCTS_COLLECTION));

    return productsSnapshot.docs.map((productDoc) => ({
        id: productDoc.id,
        ...productDoc.data(),
    }));
};

export const getProductByIdRepository = async (id) => {
    const productRef = doc(db, PRODUCTS_COLLECTION, id);
    const productSnapshot = await getDoc(productRef);

    if (!productSnapshot.exists()) {
        return null;
    }

    return {
        id: productSnapshot.id,
        ...productSnapshot.data(),
    };
};

export const createProductRepository = async (productData) => {
    const productRef = await addDoc(collection(db, PRODUCTS_COLLECTION), productData);

    return {
        id: productRef.id,
        ...productData,
    };
};

export const deleteProductRepository = async (id) => {
    const productRef = doc(db, PRODUCTS_COLLECTION, id);
    const productSnapshot = await getDoc(productRef);

    if (!productSnapshot.exists()) {
        return null;
    }

    const deletedProduct = {
        id: productSnapshot.id,
        ...productSnapshot.data(),
    };

    await deleteDoc(productRef);
    return deletedProduct;
};

export const findProductByTitleAndCategoryRepository = async (title, category) => {
    const productsQuery = query(
        collection(db, PRODUCTS_COLLECTION),
        where('title', '==', title),
        where('category', '==', category)
    );

    const productsSnapshot = await getDocs(productsQuery);

    if (productsSnapshot.empty) {
        return null;
    }

    const productDoc = productsSnapshot.docs[0];

    return {
        id: productDoc.id,
        ...productDoc.data(),
    };
};
