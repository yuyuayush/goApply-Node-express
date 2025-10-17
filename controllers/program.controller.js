import Program from "../models/Program.js";
import {mockPrograms} from "../constant/index.js";

/**
 * @swagger
 * tags:
 *   name: Programs
 *   description: Program management API
 */

/**
 * @swagger
 * /api/programs/bootstrap:
 *   post:
 *     summary: Add multiple programs to the database
 *     tags: [Programs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               programs:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     university:
 *                       type: string
 *                       example: "University of Melbourne"
 *                     program:
 *                       type: string
 *                       example: "Master of Data Science"
 *                     city:
 *                       type: string
 *                       example: "Melbourne"
 *                     state:
 *                       type: string
 *                       example: "Victoria"
 *                     duration:
 *                       type: string
 *                       example: "2 years"
 *                     tuition:
 *                       type: string
 *                       example: "$45,824 AUD/year"
 *                     ranking:
 *                       type: string
 *                       example: "#33 Global"
 *                     rating:
 *                       type: number
 *                       example: 4.8
 *                     deadline:
 *                       type: string
 *                       format: date
 *                       example: "2025-02-28"
 *                     requirements:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["GPA: 3.5+", "IELTS: 6.5+"]
 *                     tags:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["Industry-focused", "Internship"]
 *     responses:
 *       201:
 *         description: Programs added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Programs saved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Program'
 *       400:
 *         description: No programs provided
 *       500:
 *         description: Failed to save programs
 */
export const addPrograms = async (req, res) => {
    try {
        const programs = req.body.programs;


        if (!programs || !programs.length) {
            return res.status(400).json({success: false, message: "No programs provided"});
        }

        const savedPrograms = await Program.insertMany(mockPrograms);
        res.status(201).json({success: true, message: "Programs saved successfully", data: savedPrograms});
    } catch (error) {
        console.error("Error saving programs:", error);
        res.status(500).json({success: false, message: "Failed to save programs"});
    }
};

/**
 * @swagger
 * /api/programs:
 *   get:
 *     summary: Get all programs
 *     tags: [Programs]
 *     responses:
 *       200:
 *         description: List of all programs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Program'
 *       500:
 *         description: Failed to fetch programs
 */
export const getPrograms = async (req, res) => {
    try {
        const programs = await Program.find().sort({createdAt: -1});
        res.status(200).json({success: true, data: programs});
    } catch (error) {
        console.error("Error fetching programs:", error);
        res.status(500).json({success: false, message: "Failed to fetch programs"});
    }
};


/**
 * @swagger
 * /api/programs/{id}:
 *   get:
 *     summary: Get a single program by ID
 *     tags: [Programs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The program ID
 *     responses:
 *       200:
 *         description: Program found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Program'
 *       404:
 *         description: Program not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Program not found"
 *       500:
 *         description: Failed to fetch program
 */
export const getProgram = async (req, res) => {
    try {
        const program = await Program.findById(req.params.id);
        if (!program) {
            return res.status(404).json({success: false, message: "Program not found"});
        }
        res.status(200).json({success: true, data: program});
    } catch (error) {
        console.error("Error fetching program:", error);
        res.status(500).json({success: false, message: "Failed to fetch program"});
    }
};

