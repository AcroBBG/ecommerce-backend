const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");

exports.getAllProducts = asyncHandler(async (req, res) => {
  const { category, minPrice, maxPrice, inStock, search } = req.query;
  let query = {};

  if (category) query.category = category;
  if (minPrice || maxPrice) query.price = { $gte: minPrice || 0, $lte: maxPrice || Infinity };
  if (inStock === "true") query.inStock = true;
  if (search) query.name = { $regex: search, $options: "i" };

  const products = await Product.find(query);
  res.status(200).json({ status: "success", data: products });
});

exports.getProduct = asyncHandler(async (req, res) => {
  // Task 5: Populate only name and description
  const product = await Product.findById(req.params.id).populate("category", "name description");
  if (!product) throw new AppError("No product found with that ID", 404);
  res.status(200).json({ status: "success", data: product });
});
