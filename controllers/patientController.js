const path = require("path");
const Patient = require("../models/Patient");
const { sendEmail } = require("../services/emailService");

// Register Page
const registerPage = (req, res) => {
    res.sendFile(path.join(__dirname, "../views/register.html"));
};

// Register Patient
const registerPatient = async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            age,
            gender,
            bloodGroup,
            address
        } = req.body;

        const existingPatient = await Patient.findOne({ email });

        if (existingPatient) {

            return res.status(400).json({
                success: false,
                message: "Patient already exists."
            });

        }

        const patient = new Patient({

            name,
            email,
            phone,
            age,
            gender,
            bloodGroup,
            address

        });

        await patient.save();

        // Send Registration Email

        await sendEmail(

            patient.email,

            "Welcome to HealthBridge",

            `
            <h2>Welcome to HealthBridge</h2>

            <p>Dear <b>${patient.name}</b>,</p>

            <p>Your registration has been completed successfully.</p>

            <h3>Registration Details</h3>

            <table border="1" cellpadding="8" cellspacing="0">

                <tr>

                    <td><b>Name</b></td>

                    <td>${patient.name}</td>

                </tr>

                <tr>

                    <td><b>Email</b></td>

                    <td>${patient.email}</td>

                </tr>

                <tr>

                    <td><b>Phone</b></td>

                    <td>${patient.phone}</td>

                </tr>

            </table>

            <br>

            <p>
            Thank you for choosing
            <b>HealthBridge Hospital Management System</b>.
            </p>

            <p>
            We look forward to serving you.
            </p>

            <br>

            <p>
            Regards,<br>
            <b>HealthBridge Team</b>
            </p>

            `

        );

        res.status(201).json({

            success: true,
            message: "Patient Registered Successfully",
            patient

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Error Registering Patient"

        });

    }

};

// Get All Patients
const getPatients = async (req, res) => {

    try {

        const patients = await Patient.find().sort({

            createdAt: -1

        });

        res.status(200).json({

            success: true,
            count: patients.length,
            patients

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Error Fetching Patients"

        });

    }

};

// Get Patient By ID
const getPatientById = async (req, res) => {

    try {

        const patient = await Patient.findById(req.params.id);

        if (!patient) {

            return res.status(404).json({

                success: false,
                message: "Patient Not Found"

            });

        }

        res.status(200).json({

            success: true,
            patient

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Error Fetching Patient"

        });

    }

};

// Update Patient
const updatePatient = async (req, res) => {

    try {

        const patient = await Patient.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true,
                runValidators: true

            }

        );

        if (!patient) {

            return res.status(404).json({

                success: false,
                message: "Patient Not Found"

            });

        }

        res.status(200).json({

            success: true,
            message: "Patient Updated Successfully",
            patient

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Error Updating Patient"

        });

    }

};

// Delete Patient
const deletePatient = async (req, res) => {

    try {

        const patient = await Patient.findByIdAndDelete(req.params.id);

        if (!patient) {

            return res.status(404).json({

                success: false,
                message: "Patient Not Found"

            });

        }

        res.status(200).json({

            success: true,
            message: "Patient Deleted Successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Error Deleting Patient"

        });

    }

};

module.exports = {

    registerPage,
    registerPatient,
    getPatients,
    getPatientById,
    updatePatient,
    deletePatient

};