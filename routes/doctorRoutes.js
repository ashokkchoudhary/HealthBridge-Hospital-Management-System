const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {

    doctorPage,

    getDoctors,

    getDoctorById,

    addDoctors,

    updateDoctor,

    deleteDoctor

} = require("../controllers/doctorController");

// Doctor Page

router.get("/doctor", doctorPage);

// Doctor APIs

router.get("/doctors-data", auth, getDoctors);

router.get("/doctors/:id", auth, getDoctorById);

router.post("/add-doctors", auth, addDoctors);

router.put("/doctors/:id", auth, updateDoctor);

router.delete("/doctors/:id", auth, deleteDoctor);

module.exports = router;