
const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const axios = require("axios");
const FormData = require("form-data");

require("dotenv").config();

// Plant identification endpoint
router.post("/analyse", (req, res) => {

    upload.single("plantImage")(req, res, async (uploadError) => {

        if (uploadError) {
            return res.status(400).json({
                success: false,
                message: uploadError.message
            });
        }

        try {

            // Check uploaded image
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Please upload a plant photograph."
                });
            }

            // Check API key
            const apiKey = process.env.PLANTNET_API_KEY;

            if (!apiKey) {
                return res.status(500).json({
                    success: false,
                    message: "Plant identification service is not configured."
                });
            }

            // Prepare image for Pl@ntNet
            const form = new FormData();

            form.append(
                "images",
                req.file.buffer,
                {
                    filename: req.file.originalname,
                    contentType: req.file.mimetype
                }
            );

            form.append("organs", "auto");

            // Send image to Pl@ntNet
            const response = await axios.post(
                "https://my-api.plantnet.org/v2/identify/all",
                form,
                {
                    params: {
                        "api-key": apiKey
                    },
                    headers: form.getHeaders(),
                    maxBodyLength: 10 * 1024 * 1024,
                    timeout: 30000
                }
            );

            const results = response.data.results || [];

            if (results.length === 0) {
                return res.json({
                    success: true,
                    identified: false,
                    message: "No confident plant identification was returned. Try another clear photograph."
                });
            }

            // Return the top three possible matches
            const plants = results.slice(0, 3).map((item) => ({
                scientificName:
                    item.species?.scientificNameWithoutAuthor || "Unknown",

                commonNames:
                    item.species?.commonNames || [],

                family:
                    item.species?.family?.scientificNameWithoutAuthor || "Unknown",

                confidence:
                    Math.round((item.score || 0) * 100)
            }));

            return res.json({
                success: true,
                identified: true,
                plants: plants,
                remainingRequests:
                    response.data.remainingIdentificationRequests
            });

        } catch (error) {

            console.error(
                "Plant identification error:",
                error.response?.data || error.message
            );

            if (error.code === "ECONNABORTED") {
                return res.status(504).json({
                    success: false,
                    message: "The identification service took too long. Please try again."
                });
            }

            return res.status(
                error.response?.status >= 400 &&
                error.response?.status < 500
                    ? error.response.status
                    : 502
            ).json({
                success: false,
                message: "Plant identification could not be completed. Please try again."
            });

        }

    });

});

module.exports = router;
