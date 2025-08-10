import {
    getAdminNotifications,
    getUnreadAdminNotificationCount,
    getUnreadNotificationCount,
    getUserNotifications,
    markAllNotificationsAsRead,
    markNotificationAsRead
} from '../service/notificationService.js';
import catchAsync from '../utils/catchAsync.js';

export const getUserNotificationsController = catchAsync(async (req, res) => {
    const { userId } = req.params;
    const notifications = await getUserNotifications(userId);

    return res.status(200).json({
        success: true,
        notifications
    });
});

export const getAdminNotificationsController = catchAsync(async (req, res) => {
    const notifications = await getAdminNotifications();

    return res.status(200).json({
        success: true,
        notifications
    });
});

export const markNotificationAsReadController = catchAsync(async (req, res) => {
    const { notificationId } = req.params;
    await markNotificationAsRead(notificationId);

    return res.status(200).json({
        success: true,
        message: 'Notification marked as read'
    });
});

export const markAllNotificationsAsReadController = catchAsync(async (req, res) => {
    const { userId } = req.params;
    await markAllNotificationsAsRead(userId);

    return res.status(200).json({
        success: true,
        message: 'All notifications marked as read'
    });
});

export const getUnreadNotificationCountController = catchAsync(async (req, res) => {
    const { userId } = req.params;
    const count = await getUnreadNotificationCount(userId);

    return res.status(200).json({
        success: true,
        count
    });
});

export const getUnreadAdminNotificationCountController = catchAsync(async (req, res) => {
    const count = await getUnreadAdminNotificationCount();

    return res.status(200).json({
        success: true,
        count
    });
}); 