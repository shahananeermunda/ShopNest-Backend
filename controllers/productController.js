
const Product = require('../models/Product');

const getProducts = async (req, res, next) => {
    try {
        const { category, size, minRating, maxPrice, saleOnly } = req.query;

        // Build filter object
        const filter = {};

        // Category filter
        if (category) {
            const categories = {
                electronics: 'electronics',
                footwear: 'footwear',
                book: 'book',
                books: 'book',
                clothing: 'clothing',
                clothes: 'clothing'
            };

            const normalizedCategory = category.trim().toLowerCase();

            if (!categories[normalizedCategory]) {
                const error = new Error('Invalid product category');
                error.statusCode = 400;
                throw error;
            }

            filter.category = categories[normalizedCategory];
        }

        // Size filter
        if (size) {
            filter.sizes = {
                $in: [size.trim()]
            };
        }

        // Rating filter (minimum rating)
        if (minRating !== undefined) {
            const rating = Number(minRating);

            if (Number.isNaN(rating) || rating < 0 || rating > 5) {
                const error = new Error('Rating must be between 0 and 5');
                error.statusCode = 400;
                throw error;
            }

            filter.rating = {
                $gte: rating
            };
        }

        // Maximum price filter
        if (maxPrice !== undefined) {
            const price = Number(maxPrice);

            if (Number.isNaN(price) || price < 0) {
                const error = new Error('Maximum price must be a valid non-negative number');
                error.statusCode = 400;
                throw error;
            }

            filter.price = {
                $lte: price
            };
        }

        // Sale-only filter
        if (saleOnly !== undefined) {
            if (saleOnly !== 'true' && saleOnly !== 'false') {
                const error = new Error('saleOnly must be true or false');
                error.statusCode = 400;
                throw error;
            }

            if (saleOnly === 'true') {
                filter.onSale = true;
            }
        }

        const products = await Product.find(filter);

        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });

    } catch (err) {
        next(err);
    }
};


//Get single product by ID
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            const error = new Error('Product not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            data: product
        });

    } catch (err) {
        next(err);
    }
};


//Create a new product
const createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product
        });

    } catch (err) {
        next(err);
    }
};


//  Update a product
const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            const error = new Error('Product not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            data: product
        });

    } catch (err) {
        next(err);
    }
};


// Delete a product
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            const error = new Error('Product not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });

    } catch (err) {
        next(err);
    }
};


// Export all controller functions

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
