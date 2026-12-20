
const mongoose = require("mongoose");

const plantSchema = new mongoose.Schema({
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

    plantDate: {
        type: Date,
        required: true
    },

    notes: {
        type: String,
        trim: true,
        default: ""
    },

    observations: [
        {
            note: {
                type: String,
                trim: true
            },
            date: {
                type: Date,
                default: Date.now
            }
        }
    ],

    // Plant photograph
    plantPhoto: {
        data: {
            type: Buffer,
            default: null
        },
        contentType: {
            type: String,
            default: ""
        }
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Plant", plantSchema);
