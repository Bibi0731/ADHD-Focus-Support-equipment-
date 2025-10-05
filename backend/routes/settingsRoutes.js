import express from "express";
import { updateSettings, fetchSettings } from "../controllers/settingsController.js";

const router = express.Router();

router.post("/", updateSettings);
router.get("/:userId", fetchSettings);

export default router;
