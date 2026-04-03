import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import { prisma } from "../config/prisma.client.js";

const generateNumbers = () => {
  const nums = new Set<number>();
  
  while (nums.size < 5) {
    nums.add(Math.floor(Math.random() * 45) + 1);
  }
  return Array.from(nums);
};

export const runDraw = async (req: AuthRequest, res: Response) => {
  try {
    const numbers = generateNumbers();
    

    const draw = await prisma.draw.create({
      data: { numbers },
    });

    return res.status(201).json({
      success: true,
      message: "Draw created successfully",
      data: draw,
    });
  } catch (error) {
    console.error("Run Draw Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to run draw",
    });
  }
};

export const checkResult = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;

    const draw = await prisma.draw.findFirst({
      orderBy: { createdAt: "desc" },
    });

    if (!draw) {
      return res.status(404).json({
        success: false,
        message: "No draw found",
      });
    }

    const scores = await prisma.score.findMany({ where: { userId } });

    if (scores.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No scores found for user",
      });
    }

    const userNumbers = scores.map(s => s.score);

    const matches = userNumbers.filter(num =>
      draw.numbers.includes(num)
    ).length;

    let winnerData = null;

    if (matches >= 3) {
      winnerData = await prisma.winner.create({
        data: {
          userId,
          drawId: draw.id,
          matchCount: matches,
        },
      });
    }

    console.log("Draw Numbers:", draw.numbers);
console.log("User Numbers:", userNumbers);
console.log("Matches:", matches);

    return res.status(200).json({
      success: true,
      message: "Result calculated",
      data: {
        matches,
        winner: winnerData,
      },
    });
  } catch (error) {
    console.error("Check Result Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to check result",
    });
  }
};


export const getDrawHistory = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;

    const draws = await prisma.draw.findMany({
      orderBy: { createdAt: "desc" },
    });

    if (draws.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No draws found",
      });
    }

    const scores = await prisma.score.findMany({
      where: { userId },
    });

    const userNumbers = scores.map(s => Number(s.score));

    const history = await Promise.all(
      draws.map(async (draw) => {
        
        const matches = userNumbers.filter(num =>
          draw.numbers.map(Number).includes(num)
        ).length;

        const winner = await prisma.winner.findFirst({
          where: {
            userId,
            drawId: draw.id,
          },
        });

        return {
          drawId: draw.id,
          numbers: draw.numbers,
          matches,
          isWinner: !!winner,
          matchCount: winner?.matchCount || 0,
          createdAt: draw.createdAt,
        };
      })
    );

    return res.status(200).json({
      success: true,
      message: "Draw history fetched",
      data: history,
    });

  } catch (error) {
    console.error("Draw History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch draw history",
    });
  }
};