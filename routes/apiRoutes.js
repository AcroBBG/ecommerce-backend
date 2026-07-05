const express = require('express');
const router = express.Router();
const fakeAuth = require('../middleware/fakeAuth');

const { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory } = require('../controllers/categoryController');
const { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { getCart, addToCart, updateCartItem, removeFromCart } = require('../controllers/cartController');
const { createOrder, getPastOrders, getOrderById } = require('../controllers/orderController');

router.get('/health', (req, res) => res.status(200).json({ status: 'UP', message: 'Server running cleanly' }));

router.route('/categories').get(getAllCategories).post(createCategory);
router.route('/categories/:id').get(getCategoryById).put(updateCategory).delete(deleteCategory);

router.route('/products').get(getAllProducts).post(createProduct);
router.route('/products/:id').get(getProductById).put(updateProduct).delete(deleteProduct);

router.route('/cart').get(fakeAuth, getCart).post(fakeAuth, addToCart);
router.route('/cart/:productId').put(fakeAuth, updateCartItem).delete(fakeAuth, removeFromCart);

router.route('/orders').post(fakeAuth, createOrder).get(fakeAuth, getPastOrders);
router.route('/orders/:id').get(fakeAuth, getOrderById);

module.exports = router;