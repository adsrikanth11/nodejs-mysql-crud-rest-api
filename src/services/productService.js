import slugify from 'slugify';
import * as productModel from '../models/productModel.js';
import ApiError from '../utils/ApiError.js';

export const createNewProduct = async (productData) => {
    if (productData.name) {
        productData.slug = slugify(productData.name, { lower: true, strict: true });
    }
    const products = await productModel.createProduct(productData);
    return products[0];
};

export const getAllProducts = async (queryParams) => {
    return await productModel.findAllProducts(queryParams);
};

export const getProductById = async (id) => {
    const products = await productModel.findProductById(id);
    if (products.length === 0) {
        throw new ApiError(404, 'Product not found');
    }
    return products[0];
};

export const getProductBySlug = async (slug) => {
    const products = await productModel.findProductBySlug(slug);
    if (products.length === 0) {
        throw new ApiError(404, 'Product not found');
    }
    return products[0];
};

export const updateProduct = async (id, updateData) => {
    const existingProduct = await productModel.findProductById(id);
    if (existingProduct.length === 0) {
        throw new ApiError(404, 'Product not found');
    }

    if (updateData.name) {
        updateData.slug = slugify(updateData.name, { lower: true, strict: true });
    }

    const result = await productModel.updateProductById(id, updateData);
    if (!result || result.length === 0) {
        throw new ApiError(400, 'No fields provided for update');
    }
    return result[0];
};

export const deleteProduct = async (id) => {
    const existingProduct = await productModel.findProductById(id);
    if (existingProduct.length === 0) {
        throw new ApiError(404, 'Product not found');
    }

    return await productModel.deleteProductById(id);
};
