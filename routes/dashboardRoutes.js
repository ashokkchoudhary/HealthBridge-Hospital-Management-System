const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {

    dashboardPage,

    getDashboardStats

} = require("../controllers/dashboardController");

// Dashboard Page

router.get("/", dashboardPage);

// Dashboard APIs

router.get("/dashboard", auth, getDashboardStats);

module.exports = router;