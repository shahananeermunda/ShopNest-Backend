require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

const products = [
    {
        name: 'Oxford Shoes',
        description: 'Oxford Shoes from ShopNest. A demo product listing for the footwear collection.',
        price: 2699,
        category: 'footwear',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&h=600&q=85&ixlib=rb-4.1.0&shopnest=79',
        discountPercentage: 15,
        rating: 4.5,
        brand: 'ShopNest',
        subcategory: 'Formal & Work Shoes',
        originalPrice: 2699,
        currentPrice: 2294,
        badge: 'sale',
        onSale: true
    },
    {
        name: 'Smart Watch',
        description: 'Smart Watch from ShopNest. A demo product listing for the electronics collection.',
        price: 3299,
        category: 'electronics',
        image: 'https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/68062PP02K_2-image1_v1786197910097.webp',
        discountPercentage: 20,
        rating: 4.6,
        brand: 'ShopNest',
        subcategory: 'Smart Home & Wearables',
        originalPrice: 3299,
        currentPrice: 2639,
        badge: 'new',
        onSale: false
    }
];

const seedProducts = async () => {
    try {
        await connectDB();

        await Product.deleteMany({});
        await Product.insertMany(products);

        console.log('Existing products removed and new products seeded successfully!');
        console.log(`${products.length} products inserted.`);

    } catch (error) {
        console.error('Error seeding products:', error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
        console.log('Database connection closed.');
    }
};

seedProducts();
