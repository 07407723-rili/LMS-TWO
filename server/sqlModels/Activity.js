const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Activity = sequelize.define("Activity", {

    classId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    dueDate: {
        type: DataTypes.DATE,
        allowNull: true
    },

    createdBy: {
        type: DataTypes.STRING,
        allowNull: false
    }

});

module.exports = Activity;