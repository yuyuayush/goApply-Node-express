import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    firstName: { type: String },
    lastName: { type: String },
    phone: { type: String },
    dateOfBirth: { type: Date },
    address: { type: String },
    role: { type: String, default: "user" },
    profileImage: { type: String },
    socialLinks: {
        linkedin: { type: String },
        github: { type: String },
        twitter: { type: String }
    },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", UserSchema);
