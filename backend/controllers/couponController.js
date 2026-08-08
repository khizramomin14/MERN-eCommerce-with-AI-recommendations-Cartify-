import asyncHandler from '../middleware/asyncHandler.js';
import Coupon from '../models/couponModel.js';

// Get Coupons
const getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find({});
  res.json(coupons);
});

// Create Coupon
const createCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.create({
    code: req.body.code,
    discount: req.body.discount,
    expiryDate: req.body.expiryDate,
  });

  res.status(201).json(coupon);
});

// Delete Coupon
const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (coupon) {
    await coupon.deleteOne();
    res.json({ message: 'Coupon Deleted' });
  } else {
    res.status(404);
    throw new Error('Coupon not found');
  }
});
// Validate Coupon
const validateCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;

  const coupon = await Coupon.findOne({
    code: code.toUpperCase(),
  });

  if (!coupon) {
    res.status(404);
    throw new Error('Invalid Coupon');
  }

  if (!coupon.active) {
    res.status(400);
    throw new Error('Coupon is inactive');
  }

  if (new Date(coupon.expiryDate) < new Date()) {
    res.status(400);
    throw new Error('Coupon expired');
  }

  res.json({
    discount: coupon.discount,
  });
});
export {
  getCoupons,
  createCoupon,
  deleteCoupon,
  validateCoupon,
};