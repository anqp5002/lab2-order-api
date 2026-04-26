const express = require('express');
const router = express.Router();

const orderController = require('../controllers/orderController');

// Viết API: GET /api/orders/search?name=... để tìm kiếm theo tên khách hàng.
router.get('/search', orderController.searchOrders);

// 1. Lay toan bo don hang (GET /api/orders)
// Viết API: GET /api/orders?status=pending để lọc đơn hàng theo trạng thái.
// Viết API: GET /api/orders?sort=asc hoặc desc để sắp xếp theo totalAmount.
router.get('/', orderController.getAllOrders);

// 2. Lay don hang theo ID (GET /api/orders/:id)
router.get('/:id', orderController.getOrderById);

// 3. Tao don hang moi (POST /api/orders)
router.post('/', orderController.createOrder);

// 4. Cap nhat trang thai don hang (PUT /api/orders/:id)
router.put('/:id', orderController.updateOrder);

// 5. Xoa don hang (DELETE /api/orders/:id)
router.delete('/:id', orderController.deleteOrder);

module.exports = router;
