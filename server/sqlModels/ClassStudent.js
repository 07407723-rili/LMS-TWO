const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ClassStudent = sequelize.define("ClassStudent", {

    classId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    studentId: {
        type: DataTypes.STRING,
        allowNull: false
    }

}, {
    timestamps: true
});

module.exports = ClassStudent;