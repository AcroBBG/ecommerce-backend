const Order = require('../models/order');
const Cart = require('../models/cart');
const Product = require('../models/Category');

exports.createOrder = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id }).populate('items.product');
    if (!cart || cart.items.length === 0) { res.status(400); throw new Error('Cart is empty'); }
    
    let totalAmount = 0; const orderItems = [];
    for (const item of cart.items) {
      if (item.product.stock < item.quantity) { res.status(400); throw new Error(`Out of stock: ${item.product.name}`); }
      totalAmount += item.product.price * item.quantity;
      orderItems.push({ product: item.product._id, quantity: item.quantity, price: item.product.price });
    }
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });
    }
    const order = await Order.create({ userId: req.user.id, items: orderItems, totalAmount });
    cart.items = []; await cart.save();
    res.status(201).json({ success: true, data: order });
  } catch (error) { next(error); }
};
exports.getPastOrders = async (req, res, next) => {
  try { res.status(200).json({ success: true, data: await Order.find({ userId: req.user.id }).populate('items.product') }); } catch (error) { next(error); }
};
exports.getOrderById = async (req, res, next) => {
  try {
    const ord = await Order.findById(req.params.id).populate('items.product');
    if (!ord) { res.status(404); throw new Error('Order not found'); }
    res.status(200).json({ success: true, data: ord });
  } catch (error) { next(error); }
};