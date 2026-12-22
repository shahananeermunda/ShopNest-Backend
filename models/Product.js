
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true
    },

    description: {
        type: String,
        required: [true, 'Product description is required'],
        trim: true
    },

    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative']
    },

    category: {
        type: String,
        required: [true, 'Product category is required'],
        lowercase: true,
        trim: true,
        enum: {
            values: [
                'electronics',
                'footwear',
                'book',
                'books',
                'clothing',
                'clothes'
            ],
            message: '{VALUE} is not a valid product category'
        },
        set: value => {
            const category = value.trim().toLowerCase();

            const categories = {
                electronics: 'electronics',
                footwear: 'footwear',
                book: 'book',
                books: 'book',
                clothing: 'clothing',
                clothes: 'clothing'
            };

            return categories[category] || category;
        }
    },

    image: {
        type: String,
        required: [true, 'Product image is required']
    },

    stock: {
        type: Number,
        default: 0,
        min: [0, 'Stock cannot be negative']
    },

    sizes: {
        type: [String],
        default: []
    },

    rating: {
        type: Number,
        min: [0, 'Rating cannot be less than 0'],
        max: [5, 'Rating cannot exceed 5'],
        default: 4
    },

    onSale: {
        type: Boolean,
        default: false
    },

    discountPercentage: {
        type: Number,
        default: 0,
        min: [0, 'Discount cannot be negative']
    },

    brand: {
        type: String,
        trim: true,
        default: 'ShopNest'
    },

    subcategory: {
        type: String,
        trim: true
    },

    originalPrice: {
        type: Number,
        min: [0, 'Original price cannot be negative']
    },

    currentPrice: {
        type: Number,
        min: [0, 'Current price cannot be negative']
    },

    badge: {
        type: String,
        trim: true
    }

}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
