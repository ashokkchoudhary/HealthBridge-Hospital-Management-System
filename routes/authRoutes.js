const express = require("express");
const router = express.Router();

const {
    loginPage,
    login,
    logout,
    createAdmin
} = require("../controllers/authController");

// Authentication

router.get("/login", loginPage);

router.post("/login", login);

router.get("/logout", logout);

// Default Admin

router.get("/create-admin", createAdmin);

module.exports = router;