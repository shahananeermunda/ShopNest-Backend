
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');

const seedUsers = async () => {
    try {
        await connectDB();

        const users = [
            {
                name: 'ShopNest Admin',
                email: 'admin@shopnest.com',
                password: 'Admin123',
                role: 'admin'
            },
            {
                name: 'Test User',
                email: 'user@shopnest.com',
                password: 'User123',
                role: 'user'
            },
            {
                name: 'Test Customer',
                email: 'customer@shopnest.com',
                password: 'Customer123',
                role: 'user'
            }
        ];

        for (const userData of users) {
            const hashedPassword = await bcrypt.hash(userData.password, 10);

            await User.findOneAndUpdate(
                { email: userData.email },
                {
                    ...userData,
                    password: hashedPassword
                },
                {
                    upsert: true,
                    new: true,
                    runValidators: true,
                    setDefaultsOnInsert: true
                }
            );
        }

        console.log('Sample users created successfully.');
        process.exit(0);

    } catch (error) {
        console.error('User seeding failed:', error.message);
        process.exit(1);
    }
};

seedUsers();
