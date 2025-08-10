import bcrypt from 'bcrypt';
import { updateUserProfileService } from '../service/userService.js';

export const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { fullName, email, phoneNumber, password } = req.body;
        // Basic validation
        if (!fullName || !email) {
            return res.status(400).json({ success: false, message: 'Full name and email are required.' });
        }
        // Email format validation
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({ success: false, message: 'Invalid email format.' });
        }
        let passwordHash;
        if (password) {
            if (password.length < 6) {
                return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
            }
            passwordHash = await bcrypt.hash(password, 10);
        }
        const updatedUser = await updateUserProfileService(userId, { fullName, email, phoneNumber, passwordHash });
        return res.json({ success: true, user: updatedUser });
    } catch (err) {
        return res.status(400).json({ success: false, message: err.message });
    }
}; 