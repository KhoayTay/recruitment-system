require("dotenv").config();

const express = require("express");
const pool = require("./src/config/db");
const authMiddleware = require("./src/middleware/authMiddleware");
const authRoutes = require("./src/routes/authRoutes");
const jobRoutes = require("./src/routes/jobRoutes");
const adminOnly = require("./src/middleware/roleMiddleware");
const applicationRoutes = require("./src/routes/applicationRoutes");

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

app.get("/", (req, res) => {
    res.send("Job Tracker API");
});

app.get(
    "/api/protected",
    authMiddleware,
    (req, res) => {

        res.json({
            message: "Protected route accessed",
            user: req.user
        })

    }
);

app.get(
    "/api/admin",
    authMiddleware,
    adminOnly,
    (req, res) => {

        res.json({
            message: "Admin route accessed"
        });

    }
);

const PORT = process.env.PORT || 5000;

pool.getConnection().then(connection => {
        console.log("MySQL Connected");
        connection.release();
        app.listen(PORT, "0.0.0.0", () => {
            console.log(
                `Server running on port ${PORT}`
            );
        });
    })
    .catch(error => {

        console.error("Database connection failed:", error);
        process.exitCode = 1;

    });