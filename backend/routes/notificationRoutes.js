import express from 'express';

const router = express.Router();

import {
  getNotifications,
  createNotification,
  markNotificationRead,
  deleteNotification,
} from '../controllers/notificationController.js';

import { protect, admin } from '../middleware/authMiddleware.js';

// Customer can see their notifications
router
  .route('/')
  .get(protect, getNotifications)
  .post(protect, admin, createNotification);

router
  .route('/:id/read')
  .put(protect, markNotificationRead);

router
  .route('/:id')
  .delete(protect, deleteNotification);

export default router;