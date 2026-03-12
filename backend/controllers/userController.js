const db = require('../config/db');

exports.registerUser = (req, res) => {

    const { name, email, password } = req.body;

    const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

    db.query(sql, [name, email, password], (err, result) => {

        if (err) {

            if (err.code === "ER_DUP_ENTRY") {
                return res.json({
                    success: false,
                    message: "Email already registered. Please login."
                });
            }

            return res.status(500).json({
                success: false,
                message: "Server error"
            });
        }

        res.json({
            success: true,
            message: "User registered successfully"
        });

    });
};

exports.loginUser = (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email=? AND password=?";

    db.query(sql, [email, password], (err, result) => {

        if (err) {
            return res.status(500).json({ message: "Server error" });
        }

        if (result.length > 0) {
            res.json({ success: true });
        } else {
            res.status(401).json({ success: false });
        }

    });
};