
const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    plantName: {
        type: String,
        required: true,
        trim: true
    },

    activity: {
        type: String,
        required: true,
        enum: [
            "Watering",
            "Natural Nourishment",
            "Soil Check",
            "Pruning",
            "General Care"
        ]
    },

    reminderDate: {
        type: Date,
        required: true
    },

    notes: {
        type: String,
        trim: true,
        default: ""
    },

    isCompleted: {
        type: Boolean,
        default: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Reminder", reminderSchema);
