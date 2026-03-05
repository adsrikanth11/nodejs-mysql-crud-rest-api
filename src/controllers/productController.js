import * as productService from '../services/productService.js';
import ApiResponse from '../utils/ApiResponse.js';
import { deleteImage } from '../utils/fileUtils.js';

export const createProduct = async (req, res, next) => {
    try {
        const result = await productService.createNewProduct(req.body);
        new ApiResponse(201, 'Product created successfully', result).send(res);
    } catch (error) {
        next(error);
    }
};

export const uploadImage = async (req, res, next) => {
    try {
        const productId = req.params.id;

        const existingProduct = await productService.getProductById(productId);
        if (existingProduct && existingProduct.image) {
            deleteImage(existingProduct.image);
        }

        // Generate the accessible URL path without '/public' since app.js maps /products directly
        const imageUrl = `/products/${req.file.filename}`;

        // Update the product in the database directly
        const updatedProduct = await productService.updateProduct(productId, { image: imageUrl });

        new ApiResponse(200, 'Image uploaded and linked to product successfully', updatedProduct).send(res);
    } catch (error) {
        next(error);
    }
};

export const getAllProducts = async (req, res, next) => {
    try {
        const result = await productService.getAllProducts(req.query);
        new ApiResponse(200, 'Products retrieved successfully', result).send(res);
    } catch (error) {
        next(error);
    }
};

export const getProductById = async (req, res, next) => {
    try {
        const product = await productService.getProductById(req.params.id);
        new ApiResponse(200, 'Product retrieved successfully', product).send(res);
    } catch (error) {
        next(error);
    }
};

export const getProductBySlug = async (req, res, next) => {
    try {
        const product = await productService.getProductBySlug(req.params.slug);
        new ApiResponse(200, 'Product retrieved successfully', product).send(res);
    } catch (error) {
        next(error);
    }
};

export const updateProduct = async (req, res, next) => {
    try {
        const result = await productService.updateProduct(req.params.id, req.body);
        new ApiResponse(200, 'Product updated successfully', result).send(res);
    } catch (error) {
        next(error);
    }
};

export const deleteProduct = async (req, res, next) => {
    try {
        const product = await productService.getProductById(req.params.id);

        // Delete from database
        await productService.deleteProduct(req.params.id);

        // Clean up the image file
        if (product && product.image) {
            deleteImage(product.image);
        }

        new ApiResponse(200, 'Product deleted successfully', null).send(res);
    } catch (error) {
        next(error);
    }
};
