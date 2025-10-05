import express from "express";
import { saveSession, fetchSessions } from "../controllers/sessionController.js";

const router = express.Router();

router.post("/", saveSession);
router.get("/:userId", fetchSessions);

export default router;
