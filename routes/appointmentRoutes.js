const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const {

    appointmentPage,

    appointmentsPage,

    bookAppointment,

    getAppointments,

    getAppointmentById,

    updateAppointment,

    deleteAppointment,

    updateAppointmentStatus,

    uploadReport,

    downloadReport

} = require("../controllers/appointmentController");

// Appointment Pages

router.get("/appointment", appointmentPage);

router.get("/appointments", appointmentsPage);

// Appointment APIs

router.post("/book-appointment", auth, bookAppointment);

router.get("/appointments-data", auth, getAppointments);

router.get("/appointments/:id", auth, getAppointmentById);

router.put("/appointments/:id", auth, updateAppointment);

router.delete("/appointments/:id", auth, deleteAppointment);

router.patch("/appointments/status/:id", auth, updateAppointmentStatus);

// Medical Report

router.post(
    "/appointments/upload/:id",
    auth,
    upload.single("report"),
    uploadReport
);

router.get(
    "/appointments/report/:id",
    auth,
    downloadReport
);

module.exports = router;