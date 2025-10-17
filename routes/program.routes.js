import express from "express";
import {addPrograms, getProgram, getPrograms} from "../controllers/program.controller.js";

const programRouter = express.Router();

programRouter.post("/bootstrap", addPrograms); // add programs to DB
programRouter.get("/", getPrograms); // fetch all programs
programRouter.get("/:id", getProgram); // fetch all programs

export default programRouter;
