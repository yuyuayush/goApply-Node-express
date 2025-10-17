import express from "express";
import {
    getMessages,
    getMessagesByConversationId,
    createMessage,
    bulkUploadMessages
} from "../controllers/message.controller.js";

const messageRoutes = express.Router();

messageRoutes.get("/", getMessages);
messageRoutes.get("/conversation/:conversationId", getMessagesByConversationId);
messageRoutes.post("/", createMessage);
messageRoutes.post("/bootstrap", bulkUploadMessages);


export default messageRoutes;
