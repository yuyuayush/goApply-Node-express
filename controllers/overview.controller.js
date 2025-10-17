import dbConnect from "../database/mongodb.js";
import Application from "../models/Application.js";

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard stats, recent applications, deadlines, and recommended programs
 */

/**
 * @swagger
 * /api/dashboard/overview:
 *   get:
 *     summary: Returns dashboard overview for the logged-in user
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard overview data fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 stats:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       title:
 *                         type: string
 *                       value:
 *                         type: string
 *                       change:
 *                         type: string
 *                       icon:
 *                         type: string
 *                       color:
 *                         type: string
 *                 recentApplications:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       university:
 *                         type: string
 *                       program:
 *                         type: string
 *                       country:
 *                         type: string
 *                       status:
 *                         type: string
 *                       statusColor:
 *                         type: string
 *                       deadline:
 *                         type: string
 *                       progress:
 *                         type: number
 *                 upcomingDeadlines:
 *                   type: array
 *                   items:
 *                     type: object
 *                 recommendedPrograms:
 *                   type: array
 *                   items:
 *                     type: object
 *       401:
 *         description: Unauthorized
 */
export const getOverview = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        // --- Static overview data ---
        const stats = [
            {
                title: "Applications Submitted",
                value: "12",
                change: "+3 this month",
                icon: "BookOpen",
                color: "text-blue-600"
            },
            {
                title: "Universities Applied",
                value: "8",
                change: "+2 this month",
                icon: "GraduationCap",
                color: "text-primary"
            },
            {
                title: "Documents Uploaded",
                value: "15",
                change: "All complete",
                icon: "FileText",
                color: "text-green-600"
            },
            {
                title: "Profile Completion",
                value: "95%",
                change: "Almost done!",
                icon: "Users",
                color: "text-orange-600"
            }
        ];

        const recentApplications = [
            {
                id: 1,
                university: "University of Toronto",
                program: "Computer Science - Masters",
                country: "Canada",
                status: "Under Review",
                statusColor: "bg-yellow-100 text-yellow-800",
                deadline: "Dec 15, 2024",
                progress: 85
            },
            {
                id: 2,
                university: "University of Melbourne",
                program: "Data Science - Masters",
                country: "Australia",
                status: "Submitted",
                statusColor: "bg-blue-100 text-blue-800",
                deadline: "Jan 31, 2025",
                progress: 100
            },
            {
                id: 3,
                university: "Imperial College London",
                program: "Artificial Intelligence - MSc",
                country: "United Kingdom",
                status: "Draft",
                statusColor: "bg-gray-100 text-gray-800",
                deadline: "Feb 28, 2025",
                progress: 60
            }
        ];

        const upcomingDeadlines = [
            {
                id: 1,
                task: "Submit recommendation letters",
                university: "University of Toronto",
                deadline: "Dec 10, 2024",
                priority: "high"
            },
            {
                id: 2,
                task: "Complete English proficiency test",
                university: "University of Sydney",
                deadline: "Dec 20, 2024",
                priority: "medium"
            },
            {
                id: 3,
                task: "Upload transcripts",
                university: "McGill University",
                deadline: "Jan 5, 2025",
                priority: "low"
            }
        ];

        const recommendedPrograms = [
            {
                id: 1,
                university: "Stanford University",
                program: "Master of Science in Computer Science",
                country: "United States",
                ranking: "#2 Global",
                match: 92,
                tuition: "$58,416/year"
            },
            {
                id: 2,
                university: "ETH Zurich",
                program: "Master in Data Science",
                country: "Switzerland",
                ranking: "#7 Global",
                match: 88,
                tuition: "$1,460/year"
            }
        ];

        // --- Send full overview response ---
        res.status(200).json({
            stats,
            recentApplications,
            upcomingDeadlines,
            recommendedPrograms
        });
    } catch (err) {
        console.error("Overview GET error:", err);
        next(err);
    }
};

/**
 * @swagger
 * /api/dashboard/overview:
 *   post:
 *     summary: Create a dashboard overview entry (optional)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       description: Overview data to save
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               stats:
 *                 type: array
 *               recentApplications:
 *                 type: array
 *               upcomingDeadlines:
 *                 type: array
 *               recommendedPrograms:
 *                 type: array
 *     responses:
 *       201:
 *         description: Overview created successfully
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
 *                   type: object
 *                   properties:
 *                     stats:
 *                       type: array
 *                     recentApplications:
 *                       type: array
 *                     upcomingDeadlines:
 *                       type: array
 *                     recommendedPrograms:
 *                       type: array
 *       401:
 *         description: Unauthorized
 */
export const createOverview = async (req, res, next) => {
    try {
        await dbConnect();
        const user = req.user;
        if (!user) return res.status(401).json({ error: "Unauthorized" });

        const { stats, recentApplications, upcomingDeadlines, recommendedPrograms } = req.body;

        res.status(201).json({
            success: true,
            message: "Dashboard overview created successfully",
            data: { stats, recentApplications, upcomingDeadlines, recommendedPrograms },
        });
    } catch (err) {
        console.error("Dashboard POST error:", err);
        next(err);
    }
};
