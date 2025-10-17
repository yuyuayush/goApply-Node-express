import express from "express";
import {
    createUniversity,
    getAllUniversities,
    getUniversityById,
    updateUniversity,
    deleteUniversity,
} from "../controllers/university.controller.js";

const router = express.Router();

router.post("/", createUniversity);         // Create
router.get("/", getAllUniversities);        // Read all
router.get("/:id", getUniversityById);      // Read one
router.put("/:id", updateUniversity);       // Update
router.delete("/:id", deleteUniversity);    // Delete

export default router;
