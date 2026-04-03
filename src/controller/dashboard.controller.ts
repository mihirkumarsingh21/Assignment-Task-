import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import { prisma } from "../config/prisma.client.js";

export const getDashboardSummary = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      });
    }

    const [totalDraws, totalWins, lastDraw, scores] = await Promise.all([
      prisma.draw.count(),

      prisma.winner.count({
        where: { userId },
      }),

      prisma.draw.findFirst({
        orderBy: { createdAt: "desc" },
      }),

      prisma.score.findMany({
        where: { userId },
      }),
    ]);

    // Prepare user numbers
    const userNumbers = scores.map((s) => Number(s.score));

    let lastMatches = 0;

    // Calculate matches only if draw exists
    if (lastDraw) {
      lastMatches = userNumbers.filter((num) =>
        lastDraw.numbers.map(Number).includes(num)
      ).length;
    }

    return res.status(200).json({
      success: true,
      message: "Dashboard summary fetched successfully",
      data: {
        totalDraws,
        totalWins,
        lastDraw: lastDraw
          ? {
              id: lastDraw.id,
              numbers: lastDraw.numbers,
              date: lastDraw.createdAt,
            }
          : null,
        lastMatches,
      },
    });

  } catch (error: any) {
    console.error("Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};