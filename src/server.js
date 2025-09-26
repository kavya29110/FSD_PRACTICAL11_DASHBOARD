const express = require("express");
const morgan = require("morgan");
const path = require("path");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(morgan("dev")); // HTTP request logger
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// View engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Routes
const homeRoute = require("./routes/home");
app.use("/", homeRoute);

// 404 Error Handler
app.use((req, res, next) => {
    res.status(404).render("error", {
        title: "404 Not Found",
        message: "The page you requested could not be found."
    });
});

// General Error Handler
app.use((err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).render("error", {
        title: `${status} Error`,
        message: err.message || "An unexpected error occurred"
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log("Press Ctrl+C to quit.");
});
