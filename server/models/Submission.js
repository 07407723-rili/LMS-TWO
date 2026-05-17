const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Submission = sequelize.define("Submission", {

    classworkId: {
        type: DataTypes.STRING,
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

    status: {
        type: DataTypes.STRING,
        defaultValue: "submitted"
    },

    grade: {
        type: DataTypes.STRING,
        allowNull: true
    },

    feedback: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

module.exports = Submission;