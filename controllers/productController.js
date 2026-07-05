const Product = require('../models/Product');
exports.getAllProducts = async (req, res, next) => {
  try { res.status(200).json({ success: true, data: await Product.find().populate('category') }); } catch (error) { next(error); }
};
exports.getProductById = async (req, res, next) => {
  try {
    const prod = await Product.findById(req.params.id).populate('category');
    if (!prod) { res.status(404); throw new Error('Product not found'); }
    res.status(200).json({ success: true, data: prod });
  } catch (error) { next(error); }
};
exports.createProduct = async (req, res, next) => {
  try { res.status(201).json({ success: true, data: await Product.create(req.body) }); } catch (error) { next(error); }
};
exports.updateProduct = async (req, res, next) => {
  try {
    const prod = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!prod) { res.status(404); throw new Error('Product not found'); }
    res.status(200).json({ success: true, data: prod });
  } catch (error) { next(error); }
};
exports.deleteProduct = async (req, res, next) => {
  try {
    const prod = await Product.findByIdAndDelete(req.params.id);
    if (!prod) { res.status(404); throw new Error('Product not found'); }
    res.status(200).json({ success: true, message: 'Product deleted' });
  } catch (error) { next(error); }
};