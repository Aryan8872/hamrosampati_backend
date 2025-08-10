import bcrypt from 'bcrypt'; // For hashing passwords
import  User  from '../models/userModel.js'; // Import the User model

export const getData = async (req, res) => {
    try {
        // Fetch all users from the database
        const users = await User.findAll({
            attributes: ['id', 'email'], // Select only specific fields to return
        });

        res.status(200).json({ message: "Users retrieved successfully", users });
    } catch (error) {
        console.error("Error retrieving users:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const createData = async (req, res) => {
    try {
        console.log("Creating user...", req.body);
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ error: "Email, and password are required" });
        }

        // Check if the user already exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: "User with this email already exists" });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create the user
        const newUser = await User.create({
            email,
            passwordHash: hashedPassword,
        });

        res.status(201).json({ message: "User created successfully", user: newUser });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const updateData = (req, res) => {
    // Logic to update existing data in the database
    res.send("Data updated successfully");
};