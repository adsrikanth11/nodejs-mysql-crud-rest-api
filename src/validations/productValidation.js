import Joi from 'joi';

// Helper for validating dynamic URLs
const objectIdParam = Joi.object({
    id: Joi.number().integer().positive().required().messages({
        'number.base': '"id" must be a number',
        'number.integer': '"id" must be an integer',
        'number.positive': '"id" must be a positive number',
        'any.required': '"id" parameter is required'
    })
});

const slugParam = Joi.object({
    slug: Joi.string().max(150).required().messages({
        'string.empty': '"slug" cannot be an empty parameter',
        'any.required': '"slug" parameter is required'
    })
});


export const createProductSchema = {
    body: Joi.object({
        name: Joi.string().max(150).required().messages({
            'string.base': '"name" should be a type of text',
            'string.empty': '"name" cannot be an empty field',
            'string.max': '"name" should have a maximum length of 150',
            'any.required': '"name" is a required field'
        }),
        description: Joi.string().allow('', null).required().messages({
            'string.base': '"description" should be a type of text',
            'string.empty': '"description" cannot be an empty field',
            'any.required': '"description" is a required field'
        }),
        price: Joi.number().precision(2).positive().required().messages({
            'number.base': '"price" should be a numeric value',
            'number.positive': '"price" must be a positive number',
            'any.required': '"price" is a required field'
        }),
        stock: Joi.number().integer().min(0).required().messages({
            'number.base': '"stock" should be a numeric value',
            'number.integer': '"stock" must be an integer',
            'number.min': '"stock" cannot be less than 0',
            'any.required': '"stock" is a required field'
        }),
        category: Joi.string().max(50).required().messages({
            'string.base': '"category" should be a type of text',
            'string.max': '"category" should have a maximum length of 50',
            'any.required': '"category" is a required field'
        }),
        is_active: Joi.boolean().required().messages({
            'boolean.base': '"is_active" should be a boolean value',
            'any.required': '"is_active" is a required field'
        })
    })
};

export const patchProductSchema = {
    params: objectIdParam,
    body: Joi.object({
        name: Joi.string().max(150).optional().messages({
            'string.base': '"name" should be a type of text',
            'string.empty': '"name" cannot be an empty field',
            'string.max': '"name" should have a maximum length of 150'
        }),
        description: Joi.string().allow('', null).optional().messages({
            'string.base': '"description" should be a type of text'
        }),
        price: Joi.number().precision(2).positive().optional().messages({
            'number.base': '"price" should be a numeric value',
            'number.positive': '"price" must be a positive number'
        }),
        stock: Joi.number().integer().min(0).optional().messages({
            'number.base': '"stock" should be a numeric value',
            'number.integer': '"stock" must be an integer',
            'number.min': '"stock" cannot be less than 0'
        }),
        category: Joi.string().max(50).optional().messages({
            'string.base': '"category" should be a type of text',
            'string.max': '"category" should have a maximum length of 50'
        }),
        is_active: Joi.boolean().optional().messages({
            'boolean.base': '"is_active" should be a boolean value'
        })
    }).min(1).messages({
        'object.min': 'At least one field must be provided for update'
    })
};

export const updateProductSchema = {
    params: objectIdParam,
    body: createProductSchema.body
};

export const getProductByIdSchema = {
    params: objectIdParam
};

export const deleteProductSchema = {
    params: objectIdParam
};

export const getProductBySlugSchema = {
    params: slugParam
};

export const uploadImageSchema = {
    params: objectIdParam,
    file: Joi.object({
        mimetype: Joi.string().valid('image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp').required().messages({
            'any.only': 'File must be an image (jpeg, jpg, png, gif, webp)',
            'any.required': 'Image file is required'
        }),
        size: Joi.number().max(1 * 1024 * 1024).messages({
            'number.max': 'Image size must be less than 1MB'
        })
    }).unknown(true).required().messages({
        'any.required': 'Image file is required'
    })
};

export const getAllProductsSchema = {
    query: Joi.object({
        page: Joi.number().integer().min(1).default(1),
        limit: Joi.number().integer().min(1).max(100).default(10),
        search: Joi.string().allow('', null).optional(),
        sortBy: Joi.string().valid('id', 'name', 'price', 'stock', 'category', 'is_active', 'created_at', 'slug').default('id'),
        sortOrder: Joi.string().valid('asc', 'desc', 'ASC', 'DESC', 'asc', 'desc').default('DESC'),
        category: Joi.string().max(50).optional(),
        minPrice: Joi.number().precision(2).min(0).optional(),
        maxPrice: Joi.number().precision(2).min(0).optional(),
        is_active: Joi.boolean().optional()
    }).unknown(true)
};
