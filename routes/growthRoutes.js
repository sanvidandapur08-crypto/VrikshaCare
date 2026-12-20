
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Plant = require("../models/Plant");
const upload = require("../middleware/upload");

// Save a new plant
router.post("/add", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        const { plantName, plantDate, notes } = req.body;

        if (!plantName || !plantDate) {
            return res.status(400).json({
                success: false,
                message: "Plant name and planting date are required."
            });
        }

        const newPlant = new Plant({
            userId: req.session.userId,
            plantName: plantName.trim(),
            plantDate,
            notes
        });

        await newPlant.save();

        res.status(201).json({
            success: true,
            message: "Plant added successfully!",
            plant: newPlant
        });

    } catch (error) {
        console.error("Add Plant Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to save plant."
        });
    }
});

// Get plants belonging to the logged-in user
router.get("/my-plants", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        const plants = await Plant.find({
            userId: req.session.userId
        })
        .select("-plantPhoto.data")
        .sort({ createdAt: -1 });

        res.json({
            success: true,
            plants
        });

    } catch (error) {
        console.error("Fetch Plants Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to fetch plants."
        });
    }
});

// Add an observation
router.post("/:id/observations", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        const { note } = req.body;

        if (!note || !note.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter an observation."
            });
        }

        const plant = await Plant.findOne({
            _id: req.params.id,
            userId: req.session.userId
        });

        if (!plant) {
            return res.status(404).json({
                success: false,
                message: "Plant not found."
            });
        }

        plant.observations.push({
            note: note.trim(),
            date: new Date()
        });

        await plant.save();

        res.status(201).json({
            success: true,
            message: "Observation added successfully!"
        });

    } catch (error) {
        console.error("Add Observation Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to save observation."
        });
    }
});

// Upload a plant photograph
router.post("/:id/photo", (req, res, next) => {
    upload.single("plantPhoto")(req, res, error => {
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
        next();
    });
}, async (req, res) => {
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
                message: "Invalid plant ID."
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a photograph."
            });
        }

        const plant = await Plant.findOne({
            _id: req.params.id,
            userId: req.session.userId
        });

        if (!plant) {
            return res.status(404).json({
                success: false,
                message: "Plant not found."
            });
        }

        plant.plantPhoto = {
            data: req.file.buffer,
            contentType: req.file.mimetype
        };

        await plant.save();

        res.json({
            success: true,
            message: "Plant photograph uploaded successfully!"
        });

    } catch (error) {
        console.error("Plant Photo Upload Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to upload photograph."
        });
    }
});

// Display a plant photograph
router.get("/:id/photo", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).send("Please login first.");
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).send("Invalid plant ID.");
        }

        const plant = await Plant.findOne({
            _id: req.params.id,
            userId: req.session.userId
        }).select("plantPhoto");

        if (!plant || !plant.plantPhoto || !plant.plantPhoto.data) {
            return res.status(404).send("Plant photograph not found.");
        }

        res.set("Content-Type", plant.plantPhoto.contentType);
        res.set("Cache-Control", "private, no-store");
        res.send(plant.plantPhoto.data);

    } catch (error) {
        console.error("Fetch Plant Photo Error:", error);
        res.status(500).send("Unable to display photograph.");
    }
});

// Edit plant details
router.put("/:id", async (req, res) => {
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
                message: "Invalid plant ID."
            });
        }

        const { plantName, plantDate, notes } = req.body;

        if (!plantName || !plantName.trim() || !plantDate) {
            return res.status(400).json({
                success: false,
                message: "Plant name and planting date are required."
            });
        }

        const plant = await Plant.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.session.userId
            },
            {
                $set: {
                    plantName: plantName.trim(),
                    plantDate,
                    notes: notes ? notes.trim() : ""
                }
            },
            {
    returnDocument: "after",
    runValidators: true
}
        );

        if (!plant) {
            return res.status(404).json({
                success: false,
                message: "Plant not found."
            });
        }

        res.json({
            success: true,
            message: "Plant details updated successfully!"
        });

    } catch (error) {
        console.error("Edit Plant Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to update plant details."
        });
    }
});

// Delete a plant record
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
                message: "Invalid plant ID."
            });
        }

        const plant = await Plant.findOneAndDelete({
            _id: req.params.id,
            userId: req.session.userId
        });

        if (!plant) {
            return res.status(404).json({
                success: false,
                message: "Plant not found."
            });
        }

        res.json({
            success: true,
            message: "Plant record deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Plant Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to delete plant."
        });
    }
});

module.exports = router;
