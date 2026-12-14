
const express = require('express');
const router = express.Router();

// Import controller functions
const {
    createOrder,
    getMyOrders,
    getAllOrders,
    getOrdersByUser,
    updateOrderStatus,
    deleteOrder
} = require('../controllers/orderController');

// Import authentication middleware
const { protect, adminOnly } = require('../middleware/auth');

// All order routes require authentication
router.use(protect);

// User routes
router.post('/', createOrder);
router.get('/my', getMyOrders);

// Admin-only routes
router.use(adminOnly);

router.get('/', getAllOrders);
router.get('/user/:userId', getOrdersByUser);
router.put('/:id/status', updateOrderStatus);
router.delete('/:id', deleteOrder);

module.exports = router;
