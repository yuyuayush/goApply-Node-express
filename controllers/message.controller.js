import Message from "../models/Message.js";
import {messages} from "../constant/index.js";

/**
 * @swagger
 * tags:
 *   name: Messages
 *   description: Manage chat messages
 */

/**
 * @swagger
 * /api/messages:
 *   get:
 *     summary: Get all messages
 *     tags: [Messages]
 *     responses:
 *       200:
 *         description: List of all messages
 */
export const getMessages = async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: 1 });
        res.status(200).json({ success: true, data: messages });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch messages" });
    }
};

/**
 * @swagger
 * /api/messages/conversation/{conversationId}:
 *   get:
 *     summary: Get messages by conversation ID
 *     tags: [Messages]
 *     parameters:
 *       - in: path
 *         name: conversationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Messages for conversation
 */
export const getMessagesByConversationId = async (req, res) => {
    try {
        const { conversationId } = req.params;
        const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });
        res.status(200).json({ success: true, data: messages });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch messages" });
    }
};

/**
 * @swagger
 * /api/messages:
 *   post:
 *     summary: Send a message in a conversation
 *     tags: [Messages]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [conversationId, senderId, content]
 *             properties:
 *               conversationId: { type: string }
 *               senderId: { type: string }
 *               content: { type: string }
 *               type: { type: string }
 *     responses:
 *       201:
 *         description: Message sent successfully
 */
export const createMessage = async (req, res) => {
    try {
        const newMessage = await Message.create(req.body);
        res.status(201).json({ success: true, data: newMessage });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to send message" });
    }
};


/**
 * @swagger
 * /api/messages/bootstrap:
 *   post:
 *     summary: Bulk upload demo messages
 *     tags: [Messages]
 *     responses:
 *       201:
 *         description: Demo messages inserted successfully
 *       500:
 *         description: Failed to upload demo messages
 */
export const bulkUploadMessages = async (req, res) => {
    try {
        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ success: false, message: "No demo messages found" });
        }

        // Optionally clear existing messages (uncomment if needed)
        // await Message.deleteMany({});

        const inserted = await Message.insertMany(messages);
        res.status(201).json({
            success: true,
            message: "Demo messages added successfully",
            count: inserted.length,
            data: inserted,
        });
    } catch (error) {
        console.error("Bulk upload failed:", error);
        res.status(500).json({ success: false, message: "Failed to upload demo messages", error: error.message });
    }
};

