const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {

    registerPage,

    registerPatient,

    getPatients,

    getPatientById,

    updatePatient,

    deletePatient

} = require("../controllers/patientController");

// Patient Pages

router.get("/register", registerPage);

// Patient APIs

router.post("/register", auth, registerPatient);

router.get("/patients", auth, getPatients);

router.get("/patients/:id", auth, getPatientById);

router.put("/patients/:id", auth, updatePatient);

router.delete("/patients/:id", auth, deletePatient);

module.exports = router;