const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
    title: String,
    description: String,
    dueDate: Date,
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

module.exports = mongoose.model("Activity", activitySchema);