import Router from "express";
import {
    uploadDocument,
    getDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument,
    bulkUploadDocuments,
} from "../controllers/document.controller.js";

const documentRouter = Router();

documentRouter.post("/", uploadDocument);
documentRouter.get("/", getDocuments);
documentRouter.get("/:id", getDocumentById);
documentRouter.put("/:id", updateDocument);
documentRouter.delete("/:id", deleteDocument);
documentRouter.post("/bootstrap", bulkUploadDocuments);

export default documentRouter;
