import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        role: { type: String },
        university: { type: String },
        avatar: { type: String },
        lastMessage: { type: String },
        timestamp: { type: String },
        unread: { type: Number, default: 0 },
        online: { type: Boolean, default: false },
        type: { type: String, enum: ["university", "support", "student", "mentor"], default: "university" },
    },
    { timestamps: true }
);

export default mongoose.model("Conversation", conversationSchema);
