const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orderController');

router.post('/', ordersController.placeOrder);
router.get('/:tableId', ordersController.getOrdersByTable);
router.put('/:id/status', ordersController.updateOrderStatus);

module.exports = router;