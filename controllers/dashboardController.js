const path = require("path");

const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");

// Dashboard Page
const dashboardPage = (req, res) => {

    res.sendFile(
        path.join(__dirname, "../views/index.html")
    );

};

// Dashboard Statistics
const getDashboardStats = async (req, res) => {

    try {

        const totalPatients = await Patient.countDocuments();

        const totalDoctors = await Doctor.countDocuments();

        const totalAppointments = await Appointment.countDocuments();

        const pendingAppointments = await Appointment.countDocuments({

            status: "Pending"

        });

        const confirmedAppointments = await Appointment.countDocuments({

            status: "Confirmed"

        });

        const completedAppointments = await Appointment.countDocuments({

            status: "Completed"

        });

        const cancelledAppointments = await Appointment.countDocuments({

            status: "Cancelled"

        });

        const recentAppointments = await Appointment
            .find()
            .sort({ createdAt: -1 })
            .limit(5);

        res.status(200).json({

            success: true,

            dashboard: {

                totalPatients,

                totalDoctors,

                totalAppointments,

                pendingAppointments,

                confirmedAppointments,

                completedAppointments,

                cancelledAppointments,

                recentAppointments

            }

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Error Loading Dashboard"

        });

    }

};

module.exports = {

    dashboardPage,

    getDashboardStats

};