const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Class = sequelize.define("Class", {
    subjectName: {
        type: DataTypes.STRING,
        allowNull: false
    },

    section: {
        type: DataTypes.STRING,
        allowNull: false
    },

    courseCode: {
        type: DataTypes.STRING,
        allowNull: true
    },

    classCode: {
        type: DataTypes.STRING,
        allowNull: false
    },

    teacherId: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Class;