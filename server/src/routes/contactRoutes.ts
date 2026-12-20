import { Router } from "express";
import { sendContactMessage } from "../controllers/contactController.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();

router.post("/", asyncHandler(sendContactMessage));

export default router;
