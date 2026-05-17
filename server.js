require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const sequelize = require("./server/config/db");

const app = express();

app.use(cors());
app.use(express.json());

/* ================= ROUTES ================= */
app.use("/api/classes", require("./server/routes/classRoutes"));
app.use("/api/activities", require("./server/routes/activityRoutes"));
app.use("/api/auth", require("./server/routes/authRoutes"));
app.use("/api/submissions", require("./server/routes/submissionRoutes"));

/* ================= MONGODB ================= */
async function connectMongo() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✔ MongoDB Connected");
    } catch (err) {
        console.log("MongoDB Error:", err.message);
    }
}

/* ================= MYSQL ================= */
async function connectSQL() {
    try {
        await sequelize.authenticate();
        console.log("✔ MySQL Connected");

        await sequelize.sync();
        console.log("✔ Models Synced");
    } catch (err) {
        console.log("MySQL Error:", err.message);
    }
}

/* ================= START SERVER ================= */
async function startServer() {
    console.log("MONGO_URI:", process.env.MONGO_URI);

    await connectMongo();
    await connectSQL();

    app.listen(5000, () => {
        console.log("🚀 Server running on port 5000");
    });
}

startServer();