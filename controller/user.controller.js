import User from "../models/user.model.js";
import generateToken from "../helper/jwt.js";
import bcrypt from "bcryptjs";

export const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
        });

        const userResponse = {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email,
        };

        res.status(201).json({
            message: "User registered successfully",
            user: userResponse,
        });

    } catch (error) {
        res.status(500).json({
            message: "Error registering user",
            error: error.message,
        });
    }
};

export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }
        const token = generateToken(user.id);

        res.status(200).json({
            message: "User logged in successfully",
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            },
        });

    } catch (error) {
        res.status(500).json({
            message: "Error logging in user",
            error: error.message,
        });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'username', 'email', 'createdAt', 'updatedAt']
        });
        res.status(200).json({
            message: "Users retrieved successfully",
            users: users,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Error retrieving users",
            error: error.message,
        });
    }
}
