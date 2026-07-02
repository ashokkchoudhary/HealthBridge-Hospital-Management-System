const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
{
    patientName: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    },

    patientEmail: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
    },

    doctorName: {
        type: String,
        required: true,
        trim: true
    },

    date: {
        type: Date,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: [
            "Pending",
            "Confirmed",
            "Completed",
            "Cancelled"
        ],
        default: "Pending"
    },

    report: {
        type: String,
        default: ""
    },

    remarks: {
        type: String,
        default: "",
        trim: true
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model("Appointment", appointmentSchema);