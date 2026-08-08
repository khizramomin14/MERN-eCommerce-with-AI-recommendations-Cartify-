import asyncHandler from '../middleware/asyncHandler.js';
import Notification from '../models/notificationModel.js';

// GET notifications for logged-in customer
const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({
    user: req.user._id,
  }).sort({ createdAt: -1 });

  res.json(notifications);
});

// CREATE notification
const createNotification = asyncHandler(async (req, res) => {
  const notification = await Notification.create({
    user: req.body.user,
    message: req.body.message,
  });

  res.status(201).json(notification);
});

// MARK notification as read
const markNotificationRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);

  if (!notification) {
    res.status(404);
    throw new Error('Notification not found');
  }

  notification.read = true;

  const updatedNotification = await notification.save();

  res.json(updatedNotification);
});

// DELETE notification
const deleteNotification = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);

  if (!notification) {
    res.status(404);
    throw new Error('Notification not found');
  }

  await notification.deleteOne();

  res.json({ message: 'Notification deleted' });
});

export {
  getNotifications,
  createNotification,
  markNotificationRead,
  deleteNotification,
};