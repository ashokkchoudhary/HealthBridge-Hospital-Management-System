const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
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

    age: {
        type: Number,
        required: true,
        min: 1,
        max: 120
    },

    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        required: true
    },

    bloodGroup: {
        type: String,
        enum: [
            "A+","A-",
            "B+","B-",
            "AB+","AB-",
            "O+","O-"
        ],
        required: true
    },

    address: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model("Patient", patientSchema);