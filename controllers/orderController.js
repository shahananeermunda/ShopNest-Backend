
const Order = require('../models/Order');

// Create a new order
const createOrder = async (req, res, next) => {
    try {
        const { items } = req.body;

        if (!items || !Array.isArray(items) || items.length === 0) {
            const err = new Error('Order must contain at least one item');
            err.statusCode = 400;
            return next(err);
        }

        // Validate items and calculate total amount
        let totalAmount = 0;

        for (const item of items) {
            if (
                !item.name ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1 ||
                typeof item.price !== 'number' ||
                !Number.isFinite(item.price) ||
                item.price < 0
            ) {
                const err = new Error('Invalid order item details');
                err.statusCode = 400;
                return next(err);
            }

            totalAmount += item.quantity * item.price;
        }

        const order = await Order.create({
            userId: req.user._id,
            items,
            totalAmount
        });

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: order
        });

    } catch (err) {
        next(err);
    }
};


// Get logged-in user's orders
const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({
            userId: req.user._id
        })
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });

    } catch (err) {
        next(err);
    }
};


// Get all orders (admin only)
const getAllOrders = async (req, res, next) => {
    try {
        const orders = await Order.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });

    } catch (err) {
        next(err);
    }
};


// Get orders by user ID (admin only)
const getOrdersByUser = async (req, res, next) => {
    try {
        const { userId } = req.params;

        if (!require('mongoose').isValidObjectId(userId)) {
            const err = new Error('Invalid user ID');
            err.statusCode = 400;
            return next(err);
        }

        const orders = await Order.find({ userId })
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });

    } catch (err) {
        next(err);
    }
};


// Update order status (admin only)
const updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            'pending',
            'shipped',
            'delivered'
        ];

        if (!allowedStatuses.includes(status)) {
            const err = new Error('Invalid order status');
            err.statusCode = 400;
            return next(err);
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!order) {
            const err = new Error('Order not found');
            err.statusCode = 404;
            return next(err);
        }

        res.status(200).json({
            success: true,
            message: 'Order status updated successfully',
            data: order
        });

    } catch (err) {
        next(err);
    }
};


// Delete order (admin only)
const deleteOrder = async (req, res, next) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);

        if (!order) {
            const err = new Error('Order not found');
            err.statusCode = 404;
            return next(err);
        }

        res.status(200).json({
            success: true,
            message: 'Order deleted successfully'
        });

    } catch (err) {
        next(err);
    }
};


module.exports = {
    createOrder,
    getMyOrders,
    getAllOrders,
    getOrdersByUser,
    updateOrderStatus,
    deleteOrder
};
