import University from "../models/University.js";

/**
 * @swagger
 * tags:
 *   name: Universities
 *   description: University management APIs
 */

/**
 * @swagger
 * /api/universities:
 *   post:
 *     summary: Create a new university
 *     tags: [Universities]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - country
 *             properties:
 *               name:
 *                 type: string
 *                 example: Harvard University
 *               country:
 *                 type: string
 *                 example: USA
 *               logoUrl:
 *                 type: string
 *                 example: https://example.com/logo.png
 *               description:
 *                 type: string
 *                 example: Top Ivy League university
 *               ranking:
 *                 type: number
 *                 example: 1
 *     responses:
 *       201:
 *         description: University created successfully
 *       500:
 *         description: Failed to create university
 */
export const createUniversity = async (req, res) => {
    try {
        const university = new University(req.body);
        await university.save();
        res.status(201).json({ message: "University created successfully", university });
    } catch (error) {
        console.error("Error creating university:", error);
        res.status(500).json({ error: "Failed to create university" });
    }
};

/**
 * @swagger
 * /api/universities:
 *   get:
 *     summary: Get all universities
 *     tags: [Universities]
 *     responses:
 *       200:
 *         description: Successfully fetched all universities
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/University'
 *       500:
 *         description: Failed to fetch universities
 */
export const getAllUniversities = async (req, res) => {
    try {
        const universities = await University.find().sort({ createdAt: -1 });
        res.status(200).json(universities);
    } catch (error) {
        console.error("Error fetching universities:", error);
        res.status(500).json({ error: "Failed to fetch universities" });
    }
};

/**
 * @swagger
 * /api/universities/{id}:
 *   get:
 *     summary: Get a university by ID
 *     tags: [Universities]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ObjectId of the university
 *         schema:
 *           type: string
 *           example: 67106d7e7f8a4b0012b8d91a
 *     responses:
 *       200:
 *         description: Successfully fetched university
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/University'
 *       404:
 *         description: University not found
 *       500:
 *         description: Failed to fetch university
 */
export const getUniversityById = async (req, res) => {
    try {
        const { id } = req.params;
        const university = await University.findById(id);
        if (!university) return res.status(404).json({ error: "University not found" });
        res.status(200).json(university);
    } catch (error) {
        console.error("Error fetching university:", error);
        res.status(500).json({ error: "Failed to fetch university" });
    }
};

/**
 * @swagger
 * /api/universities/{id}:
 *   put:
 *     summary: Update a university by ID
 *     tags: [Universities]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ObjectId of the university
 *         schema:
 *           type: string
 *           example: 67106d7e7f8a4b0012b8d91a
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/University'
 *     responses:
 *       200:
 *         description: University updated successfully
 *       404:
 *         description: University not found
 *       500:
 *         description: Failed to update university
 */
export const updateUniversity = async (req, res) => {
    try {
        const { id } = req.params;
        const university = await University.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!university) return res.status(404).json({ error: "University not found" });
        res.status(200).json({ message: "University updated successfully", university });
    } catch (error) {
        console.error("Error updating university:", error);
        res.status(500).json({ error: "Failed to update university" });
    }
};

/**
 * @swagger
 * /api/universities/{id}:
 *   delete:
 *     summary: Delete a university by ID
 *     tags: [Universities]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ObjectId of the university
 *         schema:
 *           type: string
 *           example: 67106d7e7f8a4b0012b8d91a
 *     responses:
 *       200:
 *         description: University deleted successfully
 *       404:
 *         description: University not found
 *       500:
 *         description: Failed to delete university
 */
export const deleteUniversity = async (req, res) => {
    try {
        const { id } = req.params;
        const university = await University.findByIdAndDelete(id);
        if (!university) return res.status(404).json({ error: "University not found" });
        res.status(200).json({ message: "University deleted successfully" });
    } catch (error) {
        console.error("Error deleting university:", error);
        res.status(500).json({ error: "Failed to delete university" });
    }
};

/**
 * @swagger
 * components:
 *   schemas:
 *     University:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: MongoDB ObjectId
 *           example: 67106d7e7f8a4b0012b8d91a
 *         name:
 *           type: string
 *           example: Harvard University
 *         country:
 *           type: string
 *           example: USA
 *         logoUrl:
 *           type: string
 *           example: https://example.com/logo.png
 *         description:
 *           type: string
 *           example: Prestigious Ivy League university
 *         ranking:
 *           type: number
 *           example: 1
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */
