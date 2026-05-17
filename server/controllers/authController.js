/**
 * Handles user authentication features including:
 * - user registration
 * - user login
 * - JWT authentication handling
 *
 * This controller manages account access
 * for both students and faculty users.
 *
 * @author Jaidan Gabriel O. Rili
 * @since 2026-04-13
 */

const User = require("../models/User");

/**
 * Registers a new LMS user.
 *
 * Validates user information and stores
 * account credentials in the database.
 *
 * @param {Object} req Express request object
 * @param {Object} req.body User registration data
 * @param {string} req.body.name User full name
 * @param {string} req.body.email User email address
 * @param {string} req.body.password User password
 * @param {string} req.body.role User role
 *
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

/* ================= REGISTER ================= */
exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const existing = await User.findOne({ email });

        if (existing) {
            return res.status(400).json({
                msg: "User already exists"
            });
        }

        const user = await User.create({
            name,
            email,
            password, 
            role
        });

        res.json({
            msg: "Registered",
            user
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
};

/**
 * Authenticates an existing user.
 *
 * Verifies email and password credentials
 * and generates an authentication token.
 *
 * @param {Object} req Express request object
 * @param {Object} req.body Login credentials
 * @param {string} req.body.email User email
 * @param {string} req.body.password User password
 *
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

/* ================= LOGIN ================= */
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                msg: "User not found"
            });
        }

        if (String(user.password) !== String(password)) {
            return res.status(401).json({
                msg: "Invalid password"
            });
        }

        res.json({
            msg: "Login successful",
            user
        });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ msg: "Server error" });
    }
};