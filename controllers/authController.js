const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Admin = require("../models/Admin");

// Login Page
const loginPage = (req, res) => {

    res.sendFile(path.join(__dirname, "../views/login.html"));

};

// Login
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({
                success: false,
                message: "Email and Password are required."
            });

        }

        const admin = await Admin.findOne({
            email: email.toLowerCase().trim()
        });

        if (!admin) {

            return res.status(401).json({
                success: false,
                message: "Invalid Email"
            });

        }

        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {

            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });

        }

        const token = jwt.sign(
            {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({

            success: true,

            message: "Login Successful",

            token,

            admin: {

                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role

            }

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};

// Logout
const logout = (req, res) => {

    res.status(200).json({

        success: true,

        message: "Logout Successful"

    });

};

// Create Default Admin
const createAdmin = async (req, res) => {

    try {

        const existingAdmin = await Admin.findOne({

            email: "admin@healthbridge.com"

        });

        if (existingAdmin) {

            return res.status(200).json({

                success: true,

                message: "Admin already exists."

            });

        }

        const hashedPassword = await bcrypt.hash(
            "admin123",
            10
        );

        await Admin.create({

            name: "Administrator",

            email: "admin@healthbridge.com",

            password: hashedPassword,

            role: "admin"

        });

        res.status(201).json({

            success: true,

            message: "Default Admin Created Successfully."

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Creating Admin"

        });

    }

};

module.exports = {

    loginPage,
    login,
    logout,
    createAdmin

};