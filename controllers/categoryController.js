const Category = require('../models/Category');
exports.getAllCategories = async (req, res, next) => {
  try { res.status(200).json({ success: true, data: await Category.find() }); } catch (error) { next(error); }
};
exports.getCategoryById = async (req, res, next) => {
  try {
    const cat = await Category.findById(req.params.id);
    if (!cat) { res.status(404); throw new Error('Category not found'); }
    res.status(200).json({ success: true, data: cat });
  } catch (error) { next(error); }
};
exports.createCategory = async (req, res, next) => {
  try { res.status(201).json({ success: true, data: await Category.create(req.body) }); } catch (error) { next(error); }
};
exports.updateCategory = async (req, res, next) => {
  try {
    const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!cat) { res.status(404); throw new Error('Category not found'); }
    res.status(200).json({ success: true, data: cat });
  } catch (error) { next(error); }
};
exports.deleteCategory = async (req, res, next) => {
  try {
    const cat = await Category.findByIdAndDelete(req.params.id);
    if (!cat) { res.status(404); throw new Error('Category not found'); }
    res.status(200).json({ success: true, message: 'Category deleted' });
  } catch (error) { next(error); }
};