import mongoose, { Schema } from "mongoose";

const ApplicationSchema = new Schema(
    {
        userId: { type: String, required: false, index: true },

        // University & Program Info
        university: { type: String },
        program: { type: String },
        country: { type: String },

        // Application Status
        status: {
            type: String,
            enum: ["draft", "submitted", "under_review", "reviewed", "accepted", "rejected"],
            default: "draft",
        },
        statusColor: { type: String },

        // Progress and Dates
        progress: { type: Number, default: 0 },
        submittedDate: { type: String }, // e.g., "Nov 15, 2024"
        deadline: { type: String }, // e.g., "Dec 15, 2024"
        lastUpdate: { type: String }, // e.g., "2 days ago"

        // Financial Info
        applicationFee: { type: String }, // e.g., "$125 CAD"

        // Documents
        documents: [{ type: String }], // e.g., ["Transcripts", "SOP"]
        missingDocuments: [{ type: String }], // e.g., ["English Test Score"]

        // Meta
        notes: { type: String },
    },
    { timestamps: true } // adds createdAt and updatedAt automatically
);

export default mongoose.models.Application ||
mongoose.model("Application", ApplicationSchema);
