
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Reminder = require("../models/Reminder");

// Add a new reminder
router.post("/add", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        const {
            plantName,
            activity,
            reminderDate,
            notes
        } = req.body;

        const allowedActivities = [
            "Watering",
            "Natural Nourishment",
            "Soil Check",
            "Pruning",
            "General Care"
        ];

        if (!plantName || !plantName.trim() ||
            !activity || !reminderDate) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields."
            });
        }

        if (!allowedActivities.includes(activity)) {
            return res.status(400).json({
                success: false,
                message: "Invalid care activity."
            });
        }

        const date = new Date(reminderDate);

        if (Number.isNaN(date.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid reminder date."
            });
        }

        const reminder = new Reminder({
            userId: req.session.userId,
            plantName: plantName.trim(),
            activity,
            reminderDate: date,
            notes: notes ? notes.trim() : ""
        });

        await reminder.save();

        res.status(201).json({
            success: true,
            message: "Care reminder added successfully!"
        });

    } catch (error) {
        console.error("Add Reminder Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to add reminder."
        });
    }
});

// Get logged-in user's reminders
router.get("/my-reminders", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        const reminders = await Reminder.find({
            userId: req.session.userId
        }).sort({ reminderDate: 1 });

        res.json({
            success: true,
            reminders
        });

    } catch (error) {
        console.error("Fetch Reminders Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to fetch reminders."
        });
    }
});

// Mark reminder as completed or pending
router.put("/:id/status", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reminder ID."
            });
        }

        const { isCompleted } = req.body;

        if (typeof isCompleted !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Invalid reminder status."
            });
        }

        const reminder = await Reminder.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.session.userId
            },
            {
                $set: { isCompleted }
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!reminder) {
            return res.status(404).json({
                success: false,
                message: "Reminder not found."
            });
        }

        res.json({
            success: true,
            message: "Reminder status updated!"
        });

    } catch (error) {
        console.error("Update Reminder Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to update reminder."
        });
    }
});

// Delete a reminder
router.delete("/:id", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reminder ID."
            });
        }

        const reminder = await Reminder.findOneAndDelete({
            _id: req.params.id,
            userId: req.session.userId
        });

        if (!reminder) {
            return res.status(404).json({
                success: false,
                message: "Reminder not found."
            });
        }

        res.json({
            success: true,
            message: "Reminder deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Reminder Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to delete reminder."
        });
    }
});

module.exports = router;
