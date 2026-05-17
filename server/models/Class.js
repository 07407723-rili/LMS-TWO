const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
    subjectName: String,
    section: String,
    courseCode: String,
    classCode: String,
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

module.exports = mongoose.model("Class", classSchema);