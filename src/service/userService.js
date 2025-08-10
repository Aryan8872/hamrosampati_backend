import modelPromise from '../models/index.js';

export const updateUserProfileService = async (userId, { fullName, email, phoneNumber, passwordHash }) => {
    const models = await modelPromise;
    // Check for duplicate email
    const existing = await models.User.findOne({ where: { email } });
    if (existing && existing.id !== userId) {
        throw new Error('Email already in use by another user.');
    }
    const updateData = { fullName, email, phoneNumber };
    if (passwordHash) updateData.passwordHash = passwordHash;
    await models.User.update(updateData, { where: { id: userId } });
    const updatedUser = await models.User.findByPk(userId, {
        attributes: { exclude: ['passwordHash'] }
    });
    return updatedUser;
}; 