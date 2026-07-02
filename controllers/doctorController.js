const path = require("path");
const Doctor = require("../models/Doctor");

// Doctor Page
const doctorPage = (req, res) => {
    res.sendFile(path.join(__dirname, "../views/doctor.html"));
};

// Get All Doctors
const getDoctors = async (req, res) => {

    try {

        const doctors = await Doctor.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: doctors.length,
            doctors
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error Fetching Doctors"
        });

    }

};

// Get Doctor By ID
const getDoctorById = async (req, res) => {

    try {

        const doctor = await Doctor.findById(req.params.id);

        if (!doctor) {

            return res.status(404).json({
                success: false,
                message: "Doctor Not Found"
            });

        }

        res.status(200).json({
            success: true,
            doctor
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error Fetching Doctor"
        });

    }

};

// Add Default Doctors
const addDoctors = async (req, res) => {

    try {

        const count = await Doctor.countDocuments();

        if (count > 0) {

            return res.status(200).json({
                success: true,
                message: "Doctors already exist."
            });

        }

        await Doctor.insertMany([

            {
                name: "Dr. Raj Sharma",
                specialization: "Cardiologist",
                qualification: "MBBS, MD Cardiology",
                experience: 12,
                email: "raj.sharma@healthbridge.com",
                phone: "9876543210",
                consultationFee: 800,
                timing: "10:00 AM - 2:00 PM"
            },

            {
                name: "Dr. Priya Patel",
                specialization: "Dermatologist",
                qualification: "MBBS, MD Dermatology",
                experience: 8,
                email: "priya.patel@healthbridge.com",
                phone: "9876543211",
                consultationFee: 700,
                timing: "11:00 AM - 4:00 PM"
            },

            {
                name: "Dr. Aman Singh",
                specialization: "Neurologist",
                qualification: "MBBS, DM Neurology",
                experience: 15,
                email: "aman.singh@healthbridge.com",
                phone: "9876543212",
                consultationFee: 1200,
                timing: "9:00 AM - 1:00 PM"
            },

            {
                name: "Dr. Neha Mehta",
                specialization: "Pediatrician",
                qualification: "MBBS, MD Pediatrics",
                experience: 10,
                email: "neha.mehta@healthbridge.com",
                phone: "9876543213",
                consultationFee: 600,
                timing: "10:00 AM - 3:00 PM"
            },

            {
                name: "Dr. Vikram Gupta",
                specialization: "Dentist",
                qualification: "BDS, MDS",
                experience: 9,
                email: "vikram.gupta@healthbridge.com",
                phone: "9876543214",
                consultationFee: 500,
                timing: "12:00 PM - 5:00 PM"
            },

            {
                name: "Dr. Rahul Verma",
                specialization: "General Physician",
                qualification: "MBBS",
                experience: 14,
                email: "rahul.verma@healthbridge.com",
                phone: "9876543215",
                consultationFee: 400,
                timing: "9:00 AM - 12:00 PM"
            }

        ]);

        res.status(201).json({
            success: true,
            message: "Doctors Added Successfully"
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error Adding Doctors"
        });

    }

};

// Update Doctor
const updateDoctor = async (req, res) => {

    try {

        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!doctor) {

            return res.status(404).json({
                success: false,
                message: "Doctor Not Found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Doctor Updated Successfully",
            doctor
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error Updating Doctor"
        });

    }

};

// Delete Doctor
const deleteDoctor = async (req, res) => {

    try {

        const doctor = await Doctor.findByIdAndDelete(req.params.id);

        if (!doctor) {

            return res.status(404).json({
                success: false,
                message: "Doctor Not Found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Doctor Deleted Successfully"
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error Deleting Doctor"
        });

    }

};

module.exports = {
    doctorPage,
    getDoctors,
    getDoctorById,
    addDoctors,
    updateDoctor,
    deleteDoctor
};