import mongoose, { Schema } from "mongoose";

const DeadlineSchema = new Schema({
    userId: { type: String, required: false, index: true },
    title: { type: String, required: true },
    university: { type: String, required: true },
    program: { type: String, required: true },
    country: { type: String, required: true },
    date: { type: Date, required: true },
    type: { type: String, enum: ["Application", "Documents", "Scholarship", "Interview"], required: true },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    status: { type: String, enum: ["upcoming", "completed", "overdue"], default: "upcoming" },
    daysLeft: { type: Number, default: 0 },
    requirements: [{ type: String }],
    completed: [{ type: String }],
    notes: { type: String },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Deadline || mongoose.model("Deadline", DeadlineSchema);
