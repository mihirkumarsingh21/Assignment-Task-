import express from "express";
import { checkResult, getDrawHistory, runDraw } from "../controller/draw.controller.js";
import { protectedRoute } from "../middleware/auth.middleware.js";


const router = express.Router();

router.post("/run", protectedRoute, runDraw);
router.post("/check", protectedRoute, checkResult);
router.get("/history", protectedRoute, getDrawHistory);


export default router;