import Deadline from "../models/Deadline.js";
import { deadlines } from "../constant/index.js";

/**
 * @swagger
 * tags:
 *   name: Deadlines
 *   description: API for managing application deadlines
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Deadline:
 *       type: object
 *       required:
 *         - title
 *         - university
 *         - program
 *         - country
 *         - date
 *         - type
 *       properties:
 *         _id:
 *           type: string
 *           example: 6711b1f94b9b7d0012f6d789
 *         title:
 *           type: string
 *           example: University of Toronto - Application Deadline
 *         university:
 *           type: string
 *           example: University of Toronto
 *         program:
 *           type: string
 *           example: Master of Science in Computer Science
 *         country:
 *           type: string
 *           example: Canada
 *         date:
 *           type: string
 *           format: date
 *           example: 2024-12-15
 *         type:
 *           type: string
 *           enum: [Application, Documents, Scholarship, Interview]
 *           example: Application
 *         priority:
 *           type: string
 *           enum: [low, medium, high]
 *           example: high
 *         status:
 *           type: string
 *           enum: [upcoming, overdue, completed]
 *           example: upcoming
 *         daysLeft:
 *           type: integer
 *           example: 10
 *         requirements:
 *           type: array
 *           items:
 *             type: string
 *           example: ["Transcripts", "SOP", "LORs"]
 *         completed:
 *           type: array
 *           items:
 *             type: string
 *           example: ["Transcripts", "SOP"]
 *         notes:
 *           type: string
 *           example: Final deadline - no extensions available
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/deadlines:
 *   get:
 *     summary: Get all deadlines for the logged-in user
 *     tags: [Deadlines]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully fetched all deadlines
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 count:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Deadline'
 *       500:
 *         description: Server error
 */
export const getDeadlines = async (req, res) => {
    try {
        const all = await Deadline.find().sort({ date: 1 });
        res.status(200).json({ success: true, count: all.length, data: all });
    } catch (error) {
        console.error("Error fetching deadlines:", error);
        res.status(500).json({ success: false, message: "Failed to fetch deadlines" });
    }
};

/**
 * @swagger
 * /api/deadlines/{id}:
 *   get:
 *     summary: Get a specific deadline by ID
 *     tags: [Deadlines]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ID of the deadline
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Successfully fetched the deadline
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Deadline'
 *       404:
 *         description: Deadline not found
 *       500:
 *         description: Server error
 */
export const getDeadlineById = async (req, res) => {
    try {
        const { id } = req.params;
        const deadline = await Deadline.findById(id);
        if (!deadline) return res.status(404).json({ success: false, message: "Deadline not found" });
        res.status(200).json({ success: true, data: deadline });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to get deadline" });
    }
};

/**
 * @swagger
 * /api/deadlines:
 *   post:
 *     summary: Create a new deadline
 *     tags: [Deadlines]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Deadline'
 *     responses:
 *       201:
 *         description: Deadline created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Deadline'
 *       500:
 *         description: Failed to create deadline
 */
export const createDeadline = async (req, res) => {
    try {
        const newDeadline = await Deadline.create(req.body);
        res.status(201).json({ success: true, message: "Deadline created", data: newDeadline });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to create deadline", error: error.message });
    }
};

/**
 * @swagger
 * /api/deadlines/{id}:
 *   put:
 *     summary: Update a deadline
 *     tags: [Deadlines]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ID of the deadline to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Deadline'
 *     responses:
 *       200:
 *         description: Deadline updated successfully
 *       404:
 *         description: Deadline not found
 *       500:
 *         description: Server error
 */
export const updateDeadline = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Deadline.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) return res.status(404).json({ success: false, message: "Deadline not found" });
        res.status(200).json({ success: true, message: "Deadline updated", data: updated });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to update deadline" });
    }
};

/**
 * @swagger
 * /api/deadlines/{id}:
 *   delete:
 *     summary: Delete a deadline by ID
 *     tags: [Deadlines]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ID of the deadline to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deadline deleted successfully
 *       404:
 *         description: Deadline not found
 *       500:
 *         description: Server error
 */
export const deleteDeadline = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Deadline.findByIdAndDelete(id);
        if (!deleted) return res.status(404).json({ success: false, message: "Deadline not found" });
        res.status(200).json({ success: true, message: "Deadline deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to delete deadline" });
    }
};

/**
 * @swagger
 * /api/deadlines/bootstrap:
 *   post:
 *     summary: Bulk upload mock deadlines
 *     tags: [Deadlines]
 *     description: Inserts predefined mock deadlines into the database
 *     responses:
 *       201:
 *         description: Mock deadlines created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Deadline'
 *       500:
 *         description: Bulk upload failed
 */
export const bulkUploadDeadlines = async (req, res) => {
    try {
        const inserted = await Deadline.insertMany(deadlines);
        res.status(201).json({ success: true, message: "Mock deadlines created", data: inserted });
    } catch (error) {
        res.status(500).json({ success: false, message: "Bulk upload failed" });
    }
};
