import db from '../config/db.js';

export const createProduct = async (productData) => {
    const { name, slug, description, price, stock, category, image, is_active } = productData;
    const query = 'INSERT INTO products (name, slug, description, price, stock, category, image, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    const values = [name, slug, description || null, price, stock || 0, category || null, image || null, is_active !== undefined ? is_active : true];

    const [result] = await db.query(query, values);

    return await findProductById(result.insertId);
};

export const findAllProducts = async (options = {}) => {
    const {
        page = 1,
        limit = 10,
        search,
        sortBy = 'id',
        sortOrder = 'DESC',
        category,
        minPrice,
        maxPrice,
        is_active
    } = options;

    const offset = (page - 1) * limit;

    let whereClauses = [];
    let queryParams = [];

    if (search) {
        whereClauses.push('(name LIKE ? OR description LIKE ?)');
        queryParams.push(`%${search}%`, `%${search}%`);
    }

    if (category) {
        whereClauses.push('category = ?');
        queryParams.push(category);
    }

    if (minPrice !== undefined) {
        whereClauses.push('price >= ?');
        queryParams.push(minPrice);
    }

    if (maxPrice !== undefined) {
        whereClauses.push('price <= ?');
        queryParams.push(maxPrice);
    }

    if (is_active !== undefined) {
        whereClauses.push('is_active = ?');
        queryParams.push(is_active === 'true' || is_active === true ? 1 : 0);
    }

    let whereSql = '';
    if (whereClauses.length > 0) {
        whereSql = 'WHERE ' + whereClauses.join(' AND ');
    }

    const validSortColumns = ['id', 'name', 'price', 'stock', 'category', 'is_active', 'created_at', 'slug'];
    const sortCol = validSortColumns.includes(sortBy) ? sortBy : 'id';
    const order = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const countQuery = `SELECT COUNT(*) as total FROM products ${whereSql}`;
    const [countResult] = await db.query(countQuery, queryParams);
    const total = countResult[0].total;

    const dataQuery = `SELECT * FROM products ${whereSql} ORDER BY ${sortCol} ${order} LIMIT ? OFFSET ?`;
    const dataParams = [...queryParams, parseInt(limit), parseInt(offset)];

    const [rows] = await db.query(dataQuery, dataParams);

    return {
        products: rows,
        pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(total / limit)
        }
    };
};

export const findProductById = async (id) => {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows;
};

export const findProductBySlug = async (slug) => {
    const [rows] = await db.query('SELECT * FROM products WHERE slug = ?', [slug]);
    return rows;
};

export const updateProductById = async (id, updateData) => {
    let updateFields = [];
    let queryParams = [];

    for (const [key, value] of Object.entries(updateData)) {
        if (value !== undefined) {
            updateFields.push(`${key} = ?`);
            queryParams.push(value);
        }
    }

    if (updateFields.length === 0) {
        return null; // Indicates no fields to update
    }

    queryParams.push(id);
    const query = `UPDATE products SET ${updateFields.join(', ')} WHERE id = ?`;

    const [result] = await db.query(query, queryParams);

    return await findProductById(id);
};

export const deleteProductById = async (id) => {
    const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);
    return result;
};
