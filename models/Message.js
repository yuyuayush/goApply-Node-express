import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        conversationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Conversation",
            required: true,
        },
        senderId: {
            type: String, // or mongoose.Schema.Types.ObjectId if you have a User model
            required: true,
        },
        content: { type: String, required: true },
        type: { type: String, enum: ["text", "image", "file"], default: "text" },
        timestamp: { type: String },
    },
    { timestamps: true }
);

export default mongoose.model("Message", messageSchema);
