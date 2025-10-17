import Application from "../models/Application.js";
import {mockApplications} from "../constant/index.js";

/**
 * @swagger
 * components:
 *   schemas:
 *     Application:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         userId:
 *           type: string
 *         universityId:
 *           type: string
 *         program:
 *           type: string
 *         status:
 *           type: string
 *           enum: [draft, submitted, reviewed, accepted, rejected]
 *         submittedAt:
 *           type: string
 *           format: date-time
 *         progress:
 *           type: number
 *         notes:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * tags:
 *   name: Applications
 *   description: Manage user applications
 */

/**
 * @swagger
 * /api/dashboard/applications:
 *   get:
 *     summary: Get all applications of the logged-in user
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully fetched all applications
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
 *                     $ref: '#/components/schemas/Application'
 */
export const getApplications = async (req, res, next) => {
    try {
        // const userId = req.user._id;
        // const applications = await Application.find({ userId }).sort({ createdAt: -1 });
        const applications = await Application.find().sort({createdAt: -1});
        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @swagger
 * /api/dashboard/applications/{id}:
 *   get:
 *     summary: Get a single application by ID
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Application ID
 *     responses:
 *       200:
 *         description: Application found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Application'
 *       404:
 *         description: Application not found
 */
export const getApplication = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { id } = req.params;

        const application = await Application.findOne({ _id: id, userId });
        if (!application) {
            return res.status(404).json({ success: false, message: "Application not found" });
        }

        res.status(200).json({ success: true, data: application });
    } catch (error) {
        next(error);
    }
};

/**
 * @swagger
 * /api/dashboard/applications:
 *   post:
 *     summary: Create a new application
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - universityId
 *               - program
 *             properties:
 *               universityId:
 *                 type: string
 *               program:
 *                 type: string
 *               country:
 *                  type:string
 *               university:
 *                  type:string
 *               status:
 *                 type: string
 *                 enum: [draft, submitted, reviewed, accepted, rejected]
 *               progress:
 *                 type: number
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Application created successfully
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
 *                   $ref: '#/components/schemas/Application'
 */
export const createApplication = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { universityId, program, status = "draft", progress = 0, notes = "" } = req.body;

        const newApplication = await Application.create({
            userId,
            universityId,
            program,
            status,
            progress,
            notes,
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        res.status(201).json({
            success: true,
            message: "Application created successfully",
            data: newApplication,
        });
    } catch (error) {
        next(error);
    }
};


/**
 * @swagger
 * /api/dashboard/applications/bootstrap:
 *   post:
 *     summary: Seed mock applications into the database
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Mock applications created successfully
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
 *                     $ref: '#/components/schemas/Application'
 */
export const createMultipleApplication = async (req, res, next) => {
    try {
        // Transform mock applications to match your schema
        // Insert into MongoDB
        const created = await Application.insertMany(mockApplications);

        res.status(201).json({
            success: true,
            message: "Mock applications created successfully",
            data: created,
        });
    } catch (error) {
        console.error("Error creating mock applications:", error);
        res.status(500).json({
            success: false,
            message: "Failed to create mock applications",
            error: error.message,
        });
    }
};

/**
 * @swagger
 * /api/dashboard/applications/{id}:
 *   put:
 *     summary: Update a user's application
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Application ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               universityId:
 *                 type: string
 *               program:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [draft, submitted, reviewed, accepted, rejected]
 *               progress:
 *                 type: number
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Application updated successfully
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
 *                   $ref: '#/components/schemas/Application'
 */
export const updateApplication = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { id } = req.params;
        const updateData = { ...req.body, updatedAt: new Date() };

        if (req.body.status === "submitted") {
            updateData.submittedAt = new Date();
        }

        const updated = await Application.findOneAndUpdate(
            { _id: id, userId },
            updateData,
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ success: false, message: "Application not found" });
        }

        res.status(200).json({
            success: true,
            message: "Application updated successfully",
            data: updated,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @swagger
 * /api/dashboard/applications/{id}:
 *   delete:
 *     summary: Delete a user's application
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Application ID
 *     responses:
 *       200:
 *         description: Application deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
export const deleteApplication = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { id } = req.params;

        const deleted = await Application.findOneAndDelete({ _id: id, userId });

        if (!deleted) {
            return res.status(404).json({ success: false, message: "Application not found" });
        }

        res.status(200).json({
            success: true,
            message: "Application deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};
