import type { Request, Response } from "express";
import { prisma } from "../config/prisma.client.js";
import type { AuthRequest } from "../middleware/auth.middleware.js";

export const createCharities = async (req: AuthRequest, res: Response) => {
  try {
    const charities = req.body; // Expecting array of {name, description}
    
    if (!Array.isArray(charities) || charities.length === 0) {
      return res.status(400).json({ error: "Body must be a non-empty array of charities" });
    }

    const result = await prisma.charity.createMany({
      data: charities,
      skipDuplicates: true, // duplicate names skip honge
    });

    res.status(201).json({
      message: "Charities created successfully",
      count: result.count,
    });
  } catch (error: any) {
    console.error("Error creating charities:", error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
};

// all charity.

export const getCharities = async (req: Request, res: Response) => {
  try {
    const charities = await prisma.charity.findMany({
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json({
      success: true,
      message: "Charities fetched successfully",
      data: charities,
    });
  } catch (error) {
    console.error("Get Charities Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch charities",
    });
  }
};

// single charity.

export const getCharityById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const charity = await prisma.charity.findUnique({
      where: { id: id as string },
    });

    if (!charity) {
      return res.status(404).json({
        success: false,
        message: "Charity not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Charity fetched successfully",
      data: charity,
    });
  } catch (error) {
    console.error("Get Charity Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch charity",
    });
  }
};

// update charity.

export const selectCharity = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;
    const { charityId, percentage } = req.body;

    const parseIntPercentage = parseInt(percentage)

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      });
    }

    if (!charityId) {
      return res.status(400).json({
        success: false,
        message: "Charity is required",
      });
    }

    // Validate charity exists
    const charity = await prisma.charity.findUnique({
      where: { id: charityId },
    });

    if (!charity) {
      return res.status(404).json({
        success: false,
        message: "Invalid charity selected",
      });
    }

    //  Validate percentage
    if (parseIntPercentage && parseIntPercentage < 10) {
      return res.status(400).json({
        success: false,
        message: "Minimum contribution is 10%",
      });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        charityId,
        charityPercentage: parseIntPercentage || 10,
      },
      select: {
        id: true,
        name: true,
        email: true,
        charityPercentage: true,
        charity: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Charity selected successfully",
      data: updatedUser,
    });

  } catch (error) {
    console.error("Select Charity Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to select charity",
    });
  }
};



export const getUserCharity = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      });
    }

    const charities = await prisma.charity.findMany({
      where: {
        users: { some: { id: userId } },
      },
      select: {
        id: true,
        name: true,
        description: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "User charity fetched",
      data: charities, 
    });

  } catch (error) {
    console.error("User Charity Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch user charity",
    });
  }
};