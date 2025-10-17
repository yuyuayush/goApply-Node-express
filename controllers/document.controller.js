import Document from "../models/Document.js";
import {documents} from "../constant/index.js";

/**
 * @swagger
 * tags:
 *   name: Documents
 *   description: API for managing uploaded documents
 */

/**
 * @swagger
 * /api/dashboard/documents:
 *   get:
 *     summary: Get all uploaded documents for the logged-in user
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user documents
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Document'
 *       500:
 *         description: Failed to fetch documents
 */
export const getDocuments = async (req, res) => {
    try {
        // const userId = req.user?.id || req.query.userId; // from token or query
        const documents = await Document.find().sort({ uploadedAt: -1 });
        res.status(200).json(documents);
    } catch (error) {
        console.error("Error fetching documents:", error);
        res.status(500).json({ error: "Failed to fetch documents" });
    }
};

/**
 * @swagger
 * /api/dashboard/documents:
 *   post:
 *     summary: Upload a new document
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - type
 *               - url
 *             properties:
 *               name:
 *                 type:string
 *                 example:filer
 *               userId:
 *                 type: string
 *                 example: 670ffde47d9349001a9f3a2b
 *               applicationId:
 *                 type: string
 *                 example: 670ffe847d9349001a9f3a2c
 *               type:
 *                 type: string
 *                 example: resume
 *               url:
 *                 type: string
 *                 example: https://example.com/uploads/resume.pdf
 *     responses:
 *       201:
 *         description: Document uploaded successfully
 *       500:
 *         description: Failed to upload document
 */
export const uploadDocument = async (req, res) => {
    try {
        const document = new Document(req.body);
        await document.save();
        res.status(201).json({ message: "Document uploaded successfully", document });
    } catch (error) {
        console.error("Error uploading document:", error);
        res.status(500).json({ error: "Failed to upload document" });
    }
};

/**
 * @swagger
 * /api/dashboard/documents/{id}:
 *   delete:
 *     summary: Delete a document by ID
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Document ID to delete
 *         schema:
 *           type: string
 *           example: 67107f8f7f9b2b0012f8e912
 *     responses:
 *       200:
 *         description: Document deleted successfully
 *       404:
 *         description: Document not found
 *       500:
 *         description: Failed to delete document
 */
export const deleteDocument = async (req, res) => {
    try {
        const { id } = req.params;
        const document = await Document.findByIdAndDelete(id);
        if (!document) return res.status(404).json({ error: "Document not found" });
        res.status(200).json({ message: "Document deleted successfully" });
    } catch (error) {
        console.error("Error deleting document:", error);
        res.status(500).json({ error: "Failed to delete document" });
    }
};

/**
 * @swagger
 * components:
 *   schemas:
 *     Document:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 67107f8f7f9b2b0012f8e912
 *         userId:
 *           type: string
 *           example: 670ffde47d9349001a9f3a2b
 *         applicationId:
 *           type: string
 *           example: 670ffe847d9349001a9f3a2c
 *         type:
 *           type: string
 *           example: transcript
 *         url:
 *           type: string
 *           example: https://example.com/uploads/transcript.pdf
 *         uploadedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/dashboard/documents/bootstrap:
 *   post:
 *     summary: Bulk upload mock documents
 *     tags: [Documents]
 *     responses:
 *       201:
 *         description: Mock documents uploaded successfully
 */
export const bulkUploadDocuments = async (req, res, next) => {
    try {
        const userId = req.user?._id || "mock_user";
        const docs = documents.map((doc) => ({ ...doc, userId }));
        const created = await Document.insertMany(docs);

        res.status(201).json({
            success: true,
            message: "Mock documents uploaded successfully",
            data: created,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @swagger
 * /api/dashboard/documents/{id}:
 *   put:
 *     summary: Update document details
 *     tags: [Documents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Document updated successfully
 */
export const updateDocument = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updated = await Document.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) return res.status(404).json({ success: false, message: "Document not found" });

        res.status(200).json({ success: true, message: "Document updated", data: updated });
    } catch (error) {
        next(error);
    }
};


/**
 * @swagger
 * /api/dashboard/documents/{id}:
 *   get:
 *     summary: Get a document by ID
 *     tags: [Documents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Document details
 */
export const getDocumentById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const doc = await Document.findById(id);
        if (!doc) return res.status(404).json({ success: false, message: "Document not found" });

        res.status(200).json({ success: true, data: doc });
    } catch (error) {
        next(error);
    }
};