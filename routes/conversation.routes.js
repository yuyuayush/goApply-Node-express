import express from "express";
import {
    getConversations,
    getConversationById,
    createConversation,
    bulkUploadConversations
} from "../controllers/conversation.controller.js";

const conversationRoutes = express.Router();

conversationRoutes.get("/", getConversations);
conversationRoutes.get("/:id", getConversationById);
conversationRoutes.post("/", createConversation);
conversationRoutes.post("/bootstrap", bulkUploadConversations);

export default conversationRoutes;
