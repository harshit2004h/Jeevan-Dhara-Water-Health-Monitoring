import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Get all health officials
export const getAllHealthOfficials = async (req: Request, res: Response) => {
	try {
		const healthOfficials = await prisma.user.findMany({
			where: { role: 'HEALTH_OFFICIAL' },
			include: {
				location: true,
			}
		});

		if (!healthOfficials || healthOfficials.length === 0) {
			return res.status(404).json({ message: "No health officials found." });
		}

		res.status(200).json(healthOfficials);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch health officials.", error: error.message });
	}
};

// Get health official by ID
export const getHealthOfficialById = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Health official ID is required." });
	}

	try {
		const healthOfficial = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'HEALTH_OFFICIAL'
			},
			include: {
				location: true,
				reports: {
					orderBy: { createdAt: 'desc' }
				},
				waterReports: {
					orderBy: { createdAt: 'desc' }
				}
			}
		});

		if (!healthOfficial) {
			return res.status(404).json({ message: "Health official not found." });
		}

		res.status(200).json(healthOfficial);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch health official.", error: error.message });
	}
};

// Get health reports overview for health official
export const getHealthReportsOverview = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Health official ID is required." });
	}

	try {
		const healthOfficial = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'HEALTH_OFFICIAL'
			}
		});

		if (!healthOfficial) {
			return res.status(404).json({ message: "Health official not found." });
		}

		// Get health reports in their location/area
		const healthReports = await prisma.healthReport.findMany({
			where: {
				locationId: healthOfficial.locationId || undefined
			},
			include: {
				user: {
					select: {
						id: true,
						name: true,
						email: true,
						phone: true
					}
				},
				location: true
			},
			orderBy: { createdAt: 'desc' },
			take: 20
		});

		// Get summary statistics
		const [totalReports, criticalReports, recentReports] = await Promise.all([
			prisma.healthReport.count({
				where: { locationId: healthOfficial.locationId || undefined }
			}),
			prisma.healthReport.count({
				where: { 
					locationId: healthOfficial.locationId || undefined,
					severity: { gte: 8.0 }
				}
			}),
			prisma.healthReport.count({
				where: { 
					locationId: healthOfficial.locationId || undefined,
					createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
				}
			})
		]);

		const overview = {
			healthOfficial: {
				id: healthOfficial.id,
				name: healthOfficial.name,
				email: healthOfficial.email
			},
			statistics: {
				totalReports,
				criticalReports,
				recentReports
			},
			reports: healthReports
		};

		res.status(200).json(overview);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch health reports overview.", error: error.message });
	}
};

// Get disease outbreak analysis for health official
export const getDiseaseOutbreakAnalysis = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Health official ID is required." });
	}

	try {
		const healthOfficial = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'HEALTH_OFFICIAL'
			}
		});

		if (!healthOfficial) {
			return res.status(404).json({ message: "Health official not found." });
		}

		// Get disease frequency in their area
		const diseaseAnalysis = await prisma.healthReport.groupBy({
			by: ['diseasePred'],
			where: {
				locationId: healthOfficial.locationId || undefined,
				createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Last 30 days
			},
			_count: {
				diseasePred: true
			},
			orderBy: {
				_count: {
					diseasePred: 'desc'
				}
			}
		});

		// Get recent critical cases
		const criticalCases = await prisma.healthReport.findMany({
			where: {
				locationId: healthOfficial.locationId || undefined,
				severity: { gte: 8.0 },
				createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
			},
			include: {
				user: {
					select: {
						name: true,
						phone: true
					}
				},
				location: true
			},
			orderBy: { createdAt: 'desc' }
		});

		const analysis = {
			healthOfficial: {
				id: healthOfficial.id,
				name: healthOfficial.name
			},
			diseaseFrequency: diseaseAnalysis,
			criticalCases
		};

		res.status(200).json(analysis);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch disease outbreak analysis.", error: error.message });
	}
};
