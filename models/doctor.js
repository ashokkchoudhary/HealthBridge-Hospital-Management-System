const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 60
    },

    specialization: {
        type: String,
        required: true,
        trim: true
    },

    qualification: {
        type: String,
        required: true,
        trim: true
    },

    experience: {
        type: Number,
        required: true,
        min: 0,
        max: 60
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
    },

    phone: {
        type: String,
        required: true,
        trim: true,
        match: [/^[0-9]{10}$/, "Phone number must be 10 digits"]
    },

    consultationFee: {
        type: Number,
        required: true,
        min: 0
    },

    timing: {
        type: String,
        required: true,
        trim: true
    },

    available: {
        type: Boolean,
        default: true
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model("Doctor", doctorSchema);