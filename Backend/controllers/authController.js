import {pool } from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const saltRounds = 10;
const jwtSecret = process.env.JWT_SECRET;

export default {
    register: async (req, res) => {
        const { username, password } = req.body;
        console.log({"username": username, "password": password});
        if (!username || !password) return res.status(400).json({ message: "Username and password are required" });
        try {
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            const newUser = await pool.query(
                "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username",
                [username, hashedPassword]
            );
            const token = jwt.sign({ id: newUser.rows[0].id, username: newUser.rows[0].username }, jwtSecret, { expiresIn: '1d' });
            res.status(201).json({ message: "User registered successfully", token, user: newUser.rows[0] });
        } catch (error) {
            if (error.code === '23505') {
                return res.status(409).json({ message: "Username already exists" });
            }
            res.status(500).json({ message: "Server error", error: error.message });
        }
    },
    login: async (req, res) => {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ message: "Username and password are required" });
        try {
            const userResult = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
            if (userResult.rows.length === 0) return res.status(401).json({ message: "Invalid credentials" });
            const user = userResult.rows[0];
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });
            const token = jwt.sign({ id: user.id, username: user.username }, jwtSecret, { expiresIn: '1d' });
            res.status(200).json({ message: "Login successful", token, user });
        } catch (error) {
            res.status(500).json({ message: "Server error", error: error.message });
        }
    }
};
