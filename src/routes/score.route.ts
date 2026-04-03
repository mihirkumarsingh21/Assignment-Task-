import express from "express";

import { protectedRoute } from "../middleware/auth.middleware.js";
import { addScore, getScores, getWinners } from "../controller/score.controller.js";


const router = express.Router();

router.post("/add-scores", protectedRoute, addScore);
router.get("/scores", protectedRoute, getScores);

router.get("/winners", getWinners);



export default router;