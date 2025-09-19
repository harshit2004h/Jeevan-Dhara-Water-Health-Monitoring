import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Get all community users
export const getAllCommunityUsers = async (req: Request, res: Response) => {
	try {
		const communityUsers = await prisma.user.findMany({
			where: { role: 'COMMUNITY_USER' },
			include: {
				location: true,
			}
		});

		if (!communityUsers || communityUsers.length === 0) {
			return res.status(404).json({ message: "No community users found." });
		}

		res.status(200).json(communityUsers);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch community users.", error: error.message });
	}
};

// Get community user by ID
export const getCommunityUserById = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Community user ID is required." });
	}

	try {
		const communityUser = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'COMMUNITY_USER'
			},
			include: {
				location: true,
				reports: {
					orderBy: { createdAt: 'desc' }
				},
				waterReports: {
					orderBy: { createdAt: 'desc' }
				},
				alerts: {
					orderBy: { createdAt: 'desc' },
					take: 10
				}
			}
		});

		if (!communityUser) {
			return res.status(404).json({ message: "Community user not found." });
		}

		res.status(200).json(communityUser);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch community user.", error: error.message });
	}
};


// Get community user's reports summary
export const getCommunityUserReports = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Community user ID is required." });
	}

	try {
		const communityUser = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'COMMUNITY_USER'
			}
		});

		if (!communityUser) {
			return res.status(404).json({ message: "Community user not found." });
		}

		const [healthReports, waterReports] = await Promise.all([
			prisma.healthReport.findMany({
				where: { userCognitoId: communityUser.userCognitoId },
				include: {
					location: {
						select: { address: true, city: true }
					}
				},
				orderBy: { createdAt: 'desc' }
			}),
			prisma.waterQualityReport.findMany({
				where: { userId: communityUser.id },
				include: {
					location: {
						select: { address: true, city: true }
					}
				},
				orderBy: { createdAt: 'desc' }
			})
		]);

		const summary = {
			user: {
				id: communityUser.id,
				name: communityUser.name,
				email: communityUser.email
			},
			reports: {
				health: healthReports,
				water: waterReports
			},
			statistics: {
				totalHealthReports: healthReports.length,
				totalWaterReports: waterReports.length
			}
		};

		res.status(200).json(summary);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch community user reports.", error: error.message });
	}
};

// Get alerts for community user
export const getCommunityUserAlerts = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Community user ID is required." });
	}

	try {
		const communityUser = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'COMMUNITY_USER'
			}
		});

		if (!communityUser) {
			return res.status(404).json({ message: "Community user not found." });
		}

		const alerts = await prisma.alert.findMany({
			where: {
				notifiedUsers: {
					some: { id: communityUser.id }
				}
			},
			orderBy: { createdAt: 'desc' }
		});

		res.status(200).json(alerts);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch community user alerts.", error: error.message });
	}
};
