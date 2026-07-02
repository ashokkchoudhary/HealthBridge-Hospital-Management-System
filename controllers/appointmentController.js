const path = require("path");

const Appointment = require("../models/Appointment");
const { sendEmail } = require("../services/emailService");

// Appointment Page
const appointmentPage = (req, res) => {

    res.sendFile(
        path.join(__dirname, "../views/appointment.html")
    );

};

// Appointments Page
const appointmentsPage = (req, res) => {

    res.sendFile(
        path.join(__dirname, "../views/appointments.html")
    );

};

// Book Appointment
const bookAppointment = async (req, res) => {

    try {

        const {

            patientName,
            patientEmail,
            doctorName,
            date,
            time

        } = req.body;

        const appointment = await Appointment.create({

            patientName,
            patientEmail,
            doctorName,
            date,
            time

        });

        await sendEmail(

            patientEmail,

            "Appointment Confirmation - HealthBridge",

            `
            <h2>Appointment Confirmed</h2>

            <p>Hello <b>${patientName}</b>,</p>

            <p>Your appointment has been booked successfully.</p>

            <table border="1" cellpadding="8">

                <tr>

                    <td><b>Doctor</b></td>

                    <td>${doctorName}</td>

                </tr>

                <tr>

                    <td><b>Date</b></td>

                    <td>${date}</td>

                </tr>

                <tr>

                    <td><b>Time</b></td>

                    <td>${time}</td>

                </tr>

                <tr>

                    <td><b>Status</b></td>

                    <td>${appointment.status}</td>

                </tr>

            </table>

            <br>

            <p>Thank you for choosing HealthBridge.</p>

            <p><b>HealthBridge Team</b></p>

            `

        );

        res.status(201).json({

            success: true,

            message: "Appointment Booked Successfully",

            appointment

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Booking Appointment"

        });

    }

};

// Get All Appointments
const getAppointments = async (req, res) => {

    try {

        const appointments = await Appointment
        .find()
        .sort({
            createdAt: -1
        });

        res.status(200).json({

            success: true,

            count: appointments.length,

            appointments

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Fetching Appointments"

        });

    }

};

// Get Appointment By ID
const getAppointmentById = async (req, res) => {

    try {

        const appointment = await Appointment.findById(
            req.params.id
        );

        if (!appointment) {

            return res.status(404).json({

                success: false,

                message: "Appointment Not Found"

            });

        }

        res.status(200).json({

            success: true,

            appointment

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Fetching Appointment"

        });

    }

};

// Update Appointment
const updateAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!appointment) {

            return res.status(404).json({

                success: false,

                message: "Appointment Not Found"

            });

        }

        await sendEmail(

            appointment.patientEmail,

            "Appointment Updated - HealthBridge",

            `
            <h2>Appointment Updated</h2>

            <p>Hello <b>${appointment.patientName}</b>,</p>

            <p>Your appointment details have been updated.</p>

            <table border="1" cellpadding="8">

                <tr>

                    <td><b>Doctor</b></td>

                    <td>${appointment.doctorName}</td>

                </tr>

                <tr>

                    <td><b>Date</b></td>

                    <td>${appointment.date}</td>

                </tr>

                <tr>

                    <td><b>Time</b></td>

                    <td>${appointment.time}</td>

                </tr>

                <tr>

                    <td><b>Status</b></td>

                    <td>${appointment.status}</td>

                </tr>

            </table>

            <br>

            <p>HealthBridge Team</p>

            `

        );

        res.status(200).json({

            success: true,

            message: "Appointment Updated Successfully",

            appointment

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Updating Appointment"

        });

    }

};

// Delete Appointment
const deleteAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndDelete(
            req.params.id
        );

        if (!appointment) {

            return res.status(404).json({

                success: false,

                message: "Appointment Not Found"

            });

        }

        res.status(200).json({

            success: true,

            message: "Appointment Deleted Successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Deleting Appointment"

        });

    }

};

// Update Appointment Status
const updateAppointmentStatus = async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndUpdate(

            req.params.id,

            {
                status: req.body.status
            },

            {
                new: true
            }

        );

        if (!appointment) {

            return res.status(404).json({

                success: false,

                message: "Appointment Not Found"

            });

        }

        await sendEmail(

            appointment.patientEmail,

            "Appointment Status Updated",

            `
            <h2>Status Updated</h2>

            <p>Hello <b>${appointment.patientName}</b>,</p>

            <p>Your appointment status has changed.</p>

            <h3>${appointment.status}</h3>

            <p>Doctor: ${appointment.doctorName}</p>

            <p>Date: ${appointment.date}</p>

            <p>Time: ${appointment.time}</p>

            <br>

            <p>HealthBridge Team</p>

            `

        );

        res.status(200).json({

            success: true,

            message: "Status Updated Successfully",

            appointment

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Updating Status"

        });

    }

};

// Upload Medical Report
const uploadReport = async (req, res) => {

    try {

        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {

            return res.status(404).json({

                success: false,

                message: "Appointment Not Found"

            });

        }

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please Upload a Report"

            });

        }

        appointment.report = req.file.filename;

        await appointment.save();

        res.status(200).json({

            success: true,

            message: "Medical Report Uploaded Successfully",

            appointment

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Uploading Report"

        });

    }

};

// Download Medical Report
const downloadReport = async (req, res) => {

    try {

        const appointment = await Appointment.findById(req.params.id);

        if (!appointment || !appointment.report) {

            return res.status(404).json({

                success: false,

                message: "Report Not Found"

            });

        }

        res.download(

            path.join(
                __dirname,
                "../uploads/reports",
                appointment.report
            )

        );

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Downloading Report"

        });

    }

};

module.exports = {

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

};