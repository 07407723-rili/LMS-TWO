const { DataTypes } = require("sequelize");
const sequelize = require("../config/sql");

const Submission = sequelize.define("Submission", {
    classworkId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    studentId: {
        type: DataTypes.STRING,
        allowNull: false
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    grade: {
        type: DataTypes.STRING,
        allowNull: true
    },
    feedback: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: "submitted"
    }
});

module.exports = Submission;