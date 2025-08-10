import express from 'express';
import {
    getAdminNotificationsController,
    getUnreadAdminNotificationCountController,
    getUnreadNotificationCountController,
    getUserNotificationsController,
    markAllNotificationsAsReadController,
    markNotificationAsReadController
} from '../controllers/notificationController.js';

const router = express.Router();

// Get user notifications
router.get('/user/:userId', getUserNotificationsController);

// Get admin notifications
router.get('/admin', getAdminNotificationsController);

// Mark notification as read
router.put('/read/:notificationId', markNotificationAsReadController);

// Mark all notifications as read for a user
router.put('/read-all/:userId', markAllNotificationsAsReadController);

// Get unread notification count for user
router.get('/unread-count/:userId', getUnreadNotificationCountController);

// Get unread notification count for admin
router.get('/admin/unread-count', getUnreadAdminNotificationCountController);

export default router; 