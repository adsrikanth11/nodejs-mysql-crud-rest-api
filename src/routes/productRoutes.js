import express from 'express';
import * as productController from '../controllers/productController.js';
import validate from '../middleware/validate.js';
import {
    createProductSchema,
    updateProductSchema,
    patchProductSchema,
    getProductByIdSchema,
    deleteProductSchema,
    getProductBySlugSchema,
    uploadImageSchema,
    getAllProductsSchema
} from '../validations/productValidation.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// ============================================
// 1. Static/Global Routes (No variables)
// ============================================

// Get All Products
router.get('/', validate(getAllProductsSchema), productController.getAllProducts);

// Create Product
router.post('/', validate(createProductSchema), productController.createProduct);

// ============================================
// 2. Specialized Prefix Routes
// ============================================

// Get Product By Id
router.get('/by-id/:id', validate(getProductByIdSchema), productController.getProductById);

// ============================================
// 3. Appending Action Routes (Actions on an ID)
// ============================================

// Upload Image for specific product
router.patch('/:id/upload-image', upload.single('image'), validate(uploadImageSchema), productController.uploadImage);

// ============================================
// 4. Pure Dynamic Variables (Catch-all parameters)
// ============================================

// Get Product By Slug
router.get('/:slug', validate(getProductBySlugSchema), productController.getProductBySlug);

// Update Product (Full/Partial replacement using PUT, traditionally)
router.put('/:id', validate(updateProductSchema), productController.updateProduct);

// Update Product Partially
router.patch('/:id', validate(patchProductSchema), productController.updateProduct);

// Delete Product
router.delete('/:id', validate(deleteProductSchema), productController.deleteProduct);

export default router;
