import express from "express";
import { getDashboardSummary } from "../controller/dashboard.controller.js";
import { protectedRoute } from "../middleware/auth.middleware.js";


const router = express.Router();
router.get("/summary", protectedRoute, getDashboardSummary);

export default router;
