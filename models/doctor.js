const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
    name: String,
    specialization: String,
    timing: String
});

module.exports = mongoose.model("Doctor", doctorSchema);