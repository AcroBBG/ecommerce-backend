const Cart = require('../models/cart');
exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.id }).populate('items.product');
    if (!cart) cart = await Cart.create({ userId: req.user.id, items: [] });
    res.status(200).json({ success: true, data: cart });
  } catch (error) { next(error); }
};
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) {
      cart = await Cart.create({ userId: req.user.id, items: [{ product: productId, quantity }] });
    } else {
      const idx = cart.items.findIndex(item => item.product.toString() === productId);
      if (idx > -1) cart.items[idx].quantity += (quantity || 1);
      else cart.items.push({ product: productId, quantity: quantity || 1 });
      await cart.save();
    }
    res.status(200).json({ success: true, data: cart });
  } catch (error) { next(error); }
};
exports.updateCartItem = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    const idx = cart.items.findIndex(item => item.product.toString() === req.params.productId);
    if (idx > -1) { cart.items[idx].quantity = req.body.quantity; await cart.save(); }
    res.status(200).json({ success: true, data: cart });
  } catch (error) { next(error); }
};
exports.removeFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    cart.items = cart.items.filter(item => item.product.toString() !== req.params.productId);
    await cart.save();
    res.status(200).json({ success: true, data: cart });
  } catch (error) { next(error); }
};