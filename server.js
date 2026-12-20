
require("dotenv").config();


const express = require("express");
const path = require("path");
const session = require("express-session");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const plantRoutes = require("./routes/plantRoutes");
const growthRoutes = require("./routes/growthRoutes"); // NEW
const reminderRoutes = require("./routes/reminderRoutes");

const app = express();

// =================================
// VrikshaCare Server Configuration
// =================================

// Set EJS as the template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session Configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true
    }
}));

app.use(express.static(path.join(__dirname, "public")));

// Make logged-in user details available to all EJS pages
app.use((req, res, next) => {
    res.locals.userName = req.session.userName || null;
    next();
});

// =================================
// Website Pages
// =================================

// 1. Homepage
app.get("/", (req, res) => {
    res.render("home");
});

// 2. About Us
app.get("/about", (req, res) => {
    res.render("about");
});

// 3. Plant Scanner
app.get("/plant-scanner", (req, res) => {
    res.render("plant-scanner");
});

// 4. Plant Doctor
app.get("/plant-doctor", (req, res) => {
    res.render("plant-doctor");
});

// 5. Vrikshayurveda Hub
app.get("/vrikshayurveda", (req, res) => {
    res.render("vrikshayurveda");
});

// 6. Kunapa Jala
app.get("/kunapa-jala", (req, res) => {
    res.render("kunapa-jala");
});

// 7. Growth Journey (Login Required)
app.get("/growth-journey", (req, res) => {

    if (!req.session.userId) {
        return res.redirect("/login");
    }

    res.render("growth-journey", {
        userName: req.session.userName
    });
});

// 8. Care Reminders
app.get("/reminders", (req, res) => {
    res.render("reminders");
});

// =================================
// Authentication Routes
// =================================

app.use("/", authRoutes);

// =================================
// Plant Doctor API Routes
// =================================

app.use("/api/plants", plantRoutes);

// =================================
// Growth Journey API Routes (NEW)
// =================================

app.use("/api/growth", growthRoutes);
app.use("/api/reminders", reminderRoutes);


app.get("/ask-vriksha", (req, res) => {
    res.render("ask-vriksha");
});
// =================================
// Server Error Handler
// =================================

app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);

    res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again."
    });
});

// =================================
// Start Server
// =================================

const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`VrikshaCare running at http://localhost:${PORT}`);
            console.log("MongoDB Connected Successfully!");
            console.log("Plant Doctor API route connected!");
            console.log("Growth Journey API route connected!"); // NEW
        });
    })
    .catch((error) => {
        console.error("Server startup failed:", error.message);
    });
