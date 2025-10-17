import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import {conversations} from "../constant/index.js";

/**
 * @swagger
 * tags:
 *   name: Conversations
 *   description: Manage conversations
 */

/**
 * @swagger
 * /api/conversations:
 *   get:
 *     summary: Get all conversations
 *     tags: [Conversations]
 *     responses:
 *       200:
 *         description: List of all conversations
 */
export const getConversations = async (req, res) => {
    try {
        const conversations = await Conversation.find().sort({ updatedAt: -1 });
        res.status(200).json({ success: true, data: conversations });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch conversations" });
    }
};

/**
 * @swagger
 * /api/conversations/{id}:
 *   get:
 *     summary: Get a conversation with its messages
 *     tags: [Conversations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Conversation and messages
 */
export const getConversationById = async (req, res) => {
    try {
        const { id } = req.params;
        const conversation = await Conversation.findById(id);
        if (!conversation) return res.status(404).json({ success: false, message: "Conversation not found" });

        const messages = await Message.find({ conversationId: id }).sort({ createdAt: 1 });
        res.status(200).json({ success: true, conversation, messages });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch conversation details" });
    }
};

/**
 * @swagger
 * /api/conversations:
 *   post:
 *     summary: Create a new conversation
 *     tags: [Conversations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string }
 *               role: { type: string }
 *               university: { type: string }
 *               avatar: { type: string }
 *               type: { type: string }
 *     responses:
 *       201:
 *         description: Conversation created
 */
export const createConversation = async (req, res) => {
    try {
        const newConversation = await Conversation.create(req.body);
        res.status(201).json({ success: true, data: newConversation });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to create conversation" });
    }
};



/**
 * @swagger
 * /api/conversations/bootstrap:
 *   post:
 *     summary: Bulk upload demo conversations
 *     tags: [Conversations]
 *     responses:
 *       201:
 *         description: Demo conversations inserted successfully
 *       500:
 *         description: Failed to upload demo conversations
 */
export const bulkUploadConversations = async (req, res) => {
    try {
        if (!conversations || !Array.isArray(conversations)) {
            return res.status(400).json({ success: false, message: "No demo conversations found" });
        }

        // Optionally clear existing demo data before re-uploading
        // await Conversation.deleteMany({});

        const inserted = await Conversation.insertMany(conversations);
        res.status(201).json({
            success: true,
            message: "Demo conversations added successfully",
            count: inserted.length,
            data: inserted,
        });
    } catch (error) {
        console.error("Error bulk uploading conversations:", error);
        res.status(500).json({
            success: false,
            message: "Failed to upload demo conversations",
            error: error.message,
        });
    }
};
