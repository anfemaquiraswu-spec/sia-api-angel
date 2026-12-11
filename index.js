// Angel Craven F. Maquira

// Import necessary modules
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "SIA Middleware Operational",
        timestamp: new Date().toISOString(),
    });
});

app.listen(PORT, () =>
    console.log(`Server running on Port ${PORT}`)
);