
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    logoutUser
} = require("../controllers/authController");
// Registration page
router.get("/register", (req, res) => {
    res.render("register");
});

// Process registration
router.post("/register", registerUser);

// Login page
router.get("/login", (req, res) => {
    res.render("login");
});

// Process login
router.post("/login", loginUser);

// Logout route
router.get("/logout", logoutUser);

module.exports = router;
