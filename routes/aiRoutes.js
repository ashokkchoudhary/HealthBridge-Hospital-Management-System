const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {

    aiPage,

    getAIResponse

} = require("../controllers/aiController");

// AI Page

router.get("/ai", aiPage);

// Ask AI

router.post("/ai", auth, getAIResponse);

module.exports = router;