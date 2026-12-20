
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Register a new user
exports.registerUser = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.send("Please fill all fields.");
        }

        if (password.length < 8) {
            return res.send("Password must contain at least 8 characters.");
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.send("Email is already registered.");
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = new User({
            fullName: fullName.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword
        });

        await newUser.save();

       res.render("registration-success");

    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).send("Something went wrong. Please try again.");
    }
};



 // Login an existing user
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.send("Please enter email and password.");
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.send("Invalid email or password.");
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.send("Invalid email or password.");
        }

        // Create user session
        req.session.userId = user._id.toString();
        req.session.userName = user.fullName;

        res.redirect("/growth-journey");

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).send("Something went wrong. Please try again.");
    }
};

 
// Logout user
exports.logoutUser = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error("Logout Error:", error);
            return res.status(500).send("Unable to log out.");
        }

        res.clearCookie("connect.sid");
        res.redirect("/login");
    });
};
