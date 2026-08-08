import express from 'express';

const router = express.Router();

import {
  getCoupons,
  createCoupon,
  deleteCoupon,
  validateCoupon,
} from '../controllers/couponController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router
  .route('/')
  .get(protect, getCoupons)
  .post(protect, admin, createCoupon);
router.post('/validate', validateCoupon);

router
  .route('/:id')
  .delete(protect, admin, deleteCoupon);

export default router;