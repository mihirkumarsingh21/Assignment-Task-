import { createCharities, getCharities, getCharityById, getUserCharity, selectCharity } from "../controller/charity.controller.js";
import { protectedRoute } from "../middleware/auth.middleware.js";
import express from "express";

const router = express.Router();

router.post("/create", createCharities);

router.get("/all", getCharities);
router.get("/:id", getCharityById);

router.post("/select", protectedRoute, selectCharity);
router.get("/me", protectedRoute, getUserCharity);

export default router; 