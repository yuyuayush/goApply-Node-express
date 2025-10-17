import Router from "express";
import {
    getDeadlines,
    createDeadline,
    deleteDeadline, getDeadlineById, updateDeadline, bulkUploadDeadlines,
} from "../controllers/deadline.controller.js";

const deadlineRouter = Router();

// ✅ GET all deadlines for user
deadlineRouter.get("/", getDeadlines);
deadlineRouter.get("/:id", getDeadlineById);
deadlineRouter.post("/", createDeadline);
deadlineRouter.put("/:id", updateDeadline);
deadlineRouter.delete("/:id", deleteDeadline);
deadlineRouter.post("/bootstrap", bulkUploadDeadlines);

export default deadlineRouter;
