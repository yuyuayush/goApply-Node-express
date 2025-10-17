import mongoose, { Schema } from "mongoose";

const DocumentSchema = new Schema(
    {
        userId: { type: String, required: false, index: true },
        name: { type: String, required: true },
        type: { type: String, required: true },
        format: { type: String, default: "PDF" },
        size: { type: String },
        uploadDate: { type: Date, default: Date.now },
        status: {
            type: String,
            enum: ["draft", "pending_review", "verified"],
            default: "draft",
        },
        universities: [{ type: String }],
        required: { type: Boolean, default: false },
        expiryDate: { type: Date, default: null },
    },
    { timestamps: true }
);

export default mongoose.models.Document ||
mongoose.model("Document", DocumentSchema);
