import asyncHandler from '../middleware/asyncHandler.js';
import Product from '../models/productModel.js';

// @desc    Get recommended products
// @route   GET /api/products/recommendations/:id
// @access  Public
const getRecommendations = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Find products from the same category
  const recommendations = await Product.find({
    _id: { $ne: product._id },
    category: product.category,
  })
    .sort({ rating: -1, numReviews: -1 })
    .limit(4);

  res.json(recommendations);
});

export { getRecommendations };