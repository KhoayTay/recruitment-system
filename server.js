require("dotenv").config();

const express = require("express");
const pool = require("./src/config/db");
const authRoutes = require("./src/routes/authRoutes");

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
    res.send("Job Tracker API");
});

const PORT = process.env.PORT || 5000;

pool.getConnection().then(connection => {
        console.log("MySQL Connected");
        connection.release();
        app.listen(PORT, () => {
            console.log(
                "Server running on port ${PORT}"
            );
        });
    })
    .catch(error => {

        console.error(error);

    });