
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

// Sample ShopNest products
const products = [
    {
        name: 'Wireless Headphones',
        description: 'Bluetooth wireless headphones with clear sound and comfortable ear cushions.',
        price: 1999,
        category: 'electronics',
        image: 'https://placehold.co/600x600?text=Headphones',
        stock: 20,
        sizes: [],
        rating: 4.5,
        onSale: true
    },
    {
        name: 'Smart Watch',
        description: 'Smart watch with fitness tracking and notification features.',
        price: 2499,
        category: 'electronics',
        image: 'https://placehold.co/600x600?text=Smart+Watch',
        stock: 15,
        sizes: [],
        rating: 4.2,
        onSale: false
    },
    {
        name: 'Casual Sneakers',
        description: 'Lightweight everyday sneakers with a comfortable sole.',
        price: 1499,
        category: 'footwear',
        image: 'https://placehold.co/600x600?text=Sneakers',
        stock: 25,
        sizes: ['6', '7', '8', '9', '10'],
        rating: 4.4,
        onSale: true
    },
    {
        name: 'Classic T-Shirt',
        description: 'Soft cotton casual T-shirt for everyday wear.',
        price: 799,
        category: 'clothing',
        image: 'https://placehold.co/600x600?text=T-Shirt',
        stock: 40,
        sizes: ['S', 'M', 'L', 'XL'],
        rating: 4.1,
        onSale: false
    },
    {
        name: 'Denim Jeans',
        description: 'Classic fit denim jeans suitable for casual outfits.',
        price: 1299,
        category: 'clothing',
        image: 'https://placehold.co/600x600?text=Jeans',
        stock: 18,
        sizes: ['28', '30', '32', '34', '36'],
        rating: 4.6,
        onSale: true
    },
    {
        name: 'Running Shoes',
        description: 'Comfortable running shoes designed for daily activities.',
        price: 2199,
        category: 'footwear',
        image: 'https://placehold.co/600x600?text=Running+Shoes',
        stock: 12,
        sizes: ['6', '7', '8', '9', '10'],
        rating: 4.7,
        onSale: false
    },
    {
        name: 'JavaScript Programming Book',
        description: 'A beginner-friendly guide to learning JavaScript programming.',
        price: 599,
        category: 'book',
        image: 'https://placehold.co/600x600?text=JavaScript+Book',
        stock: 30,
        sizes: [],
        rating: 4.3,
        onSale: true
    },
    {
        name: 'Laptop Backpack',
        description: 'Spacious backpack with a dedicated laptop compartment.',
        price: 999,
        category: 'clothing',
        image: 'https://placehold.co/600x600?text=Backpack',
        stock: 22,
        sizes: [],
        rating: 4.0,
        onSale: false
    }
];

// Insert or update sample products
const seedProducts = async () => {
    try {
        await connectDB();

        for (const product of products) {
            await Product.updateOne(
                { name: product.name },
                { $set: product },
                {
                    upsert: true,
                    runValidators: true
                }
            );
        }

        console.log('Sample products added successfully!');
        console.log(`${products.length} sample products processed.`);

    } catch (error) {
        console.error('Error adding sample products:', error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
        console.log('Database connection closed.');
    }
};

seedProducts();
