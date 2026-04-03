import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import { prisma } from "../config/prisma.client.js";

export const addScore = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const { scores } = req.body; 

    if (!Array.isArray(scores) || scores.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Scores must be a non-empty array",
      });
    }

    const parsedScores = scores.map((num: any) => Number(num));

    if (parsedScores.some(isNaN)) {
      return res.status(400).json({
        success: false,
        message: "All scores must be valid numbers",
      });
    }

    if (parsedScores.length > 5) {
      return res.status(400).json({
        success: false,
        message: "You can only submit up to 5 numbers",
      });
    }

    await prisma.score.deleteMany({
      where: { userId },
    });

    const newScores = await prisma.score.createMany({
      data: parsedScores.map((num: number) => ({
        score: num,
        userId,
        date: new Date(),
      })),
    });

    return res.status(201).json({
      success: true,
      message: "Scores added successfully",
      data: newScores,
    });

  } catch (error) {
    console.error("Add Score Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add scores",
    });
  }
};

export const getScores = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;

    const scores = await prisma.score.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json({
      success: true,
      message: "Scores fetched successfully",
      data: scores,
    });
  } catch (error) {
    console.error("Get Scores Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch scores",
    });
  }
};


export const getWinners = async (req: AuthRequest, res: Response) => {
  try {
    const winners = await prisma.winner.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        draw: {
          select: {
            id: true,
            numbers: true,
            createdAt: true,
          },
        },
      },
     
    });

    return res.status(200).json({
      success: true,
      message: "Winners fetched successfully",
      data: winners,
    });

  } catch (error) {
    console.error("Winners Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch winners",
    });
  }
};