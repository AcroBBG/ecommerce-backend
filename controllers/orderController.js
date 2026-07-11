const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");

exports.createOrder = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne().sort({ createdAt: -1 }); // Get latest cart
  
  // Validate stock for all items
  for (let item of cart.items) {
    const product = await Product.findById(item.product);
    if (!product || product.stock < item.quantity) {
      throw new AppError(`Insufficient stock for ${product.name}`, 400);
    }
  }

  // Deduct stock and save order
  for (let item of cart.items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
  }

  const order = await Order.create({
    items: cart.items,
    totalPrice: cart.totalPrice,
    shippingAddress: req.body.address,
    orderNumber: `ORD-${Date.now()}`
  });

  await Cart.findByIdAndDelete(cart._id); // Clear cart
  res.status(201).json({ status: "success", data: order });
});
