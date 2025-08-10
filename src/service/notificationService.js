import modelPromise from '../models/index.js';

export const createNotification = async (notificationData) => {
    const models = await modelPromise;
    console.log('Creating notification:', notificationData);
    const notification = await models.Notification.create({
        userId: notificationData.userId,
        tourRequestId: notificationData.tourRequestId,
        type: notificationData.type,
        title: notificationData.title,
        message: notificationData.message,
        isAdminNotification: notificationData.isAdminNotification || false,
    });
    console.log('Notification created:', notification.toJSON());
    return notification;
};

export const createTourNotification = async (tourData, type, isAdminNotification = false) => {
    let title, message;
    console.log("//////////////////////////////////////////////////////////////////")
    console.log(tourData)

    switch (type) {
        case 'TOUR_CREATED':
            title = 'New Tour Request';
            message = `${tourData.fullName} has requested a tour for ${tourData.Property?.propertyName || 'a property'} on ${tourData.preferredDate}`;
            break;
        case 'TOUR_UPDATED':
            title = 'Tour Request Updated';
            message = `Tour request for ${tourData.Property?.propertyName || 'a property'} has been updated`;
            break;
        case 'TOUR_CANCELLED':
            title = 'Tour Request Cancelled';
            message = `Tour request for ${tourData.Property?.propertyName || 'a property'} has been cancelled`;
            break;
        case 'TOUR_RESCHEDULED':
            title = 'Tour Request Rescheduled';
            message = `Tour request for ${tourData.Property?.propertyName || 'a property'} has been rescheduled to ${tourData.preferredDate}`;
            break;
        case 'STATUS_CHANGED':
            title = 'Tour Status Updated';
            message = `Your tour request for ${tourData.Property?.propertyName || 'a property'} status has been changed to ${tourData.newStatus || tourData.status}`;
            break;
        default:
            title = 'Tour Notification';
            message = 'You have a new tour-related notification';
    }

    return createNotification({
        userId: isAdminNotification ? null : tourData.userId,
        tourRequestId: tourData.tourRequestId,
        type,
        title,
        message,
        isAdminNotification,
    });
};

export const getUserNotifications = async (userId) => {
    const models = await modelPromise;

    const notifications = await models.Notification.findAll({
        where: { userId },
        order: [['createdAt', 'DESC']],
        include: [
            {
                model: models.TourRequest,
                include: [{
                    model: models.Properties,
                }]
            }
        ]
    });

    return notifications;
};

export const getAdminNotifications = async () => {
    const models = await modelPromise;

    const notifications = await models.Notification.findAll({
        where: { isAdminNotification: true },
        order: [['createdAt', 'DESC']],
        include: [
            {
                model: models.TourRequest,
                include: [{
                    model: models.Properties,
                }]
            }
        ]
    });

    return notifications;
};

export const markNotificationAsRead = async (notificationId) => {
    const models = await modelPromise;

    await models.Notification.update(
        { isRead: true },
        { where: { notificationId } }
    );

    return { success: true };
};

export const markAllNotificationsAsRead = async (userId) => {
    const models = await modelPromise;
    if (userId === 'admin') {
        await models.Notification.update(
            { isRead: true },
            { where: { isAdminNotification: true } }
        );
    } else {
        await models.Notification.update(
            { isRead: true },
            { where: { userId } }
        );
    }
    return { success: true };
};

export const getUnreadNotificationCount = async (userId) => {
    const models = await modelPromise;

    const count = await models.Notification.count({
        where: {
            userId,
            isRead: false
        }
    });

    return count;
};

export const getUnreadAdminNotificationCount = async () => {
    const models = await modelPromise;

    const count = await models.Notification.count({
        where: {
            isAdminNotification: true,
            isRead: false
        }
    });

    return count;
}; 