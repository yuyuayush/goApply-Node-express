import mongoose from "mongoose";

const programSchema = new mongoose.Schema({
    university: { type: String, required: true },
    program: { type: String, required: true },
    city: String,
    state: String,
    duration: String,
    tuition: String,
    ranking: String,
    rating: Number,
    deadline: Date,
    requirements: [String],
    tags: [String],
}, { timestamps: true });

export default mongoose.model("Program", programSchema);
