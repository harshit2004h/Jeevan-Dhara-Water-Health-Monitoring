import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Get all volunteers
export const getAllVolunteers = async (req: Request, res: Response) => {
	try {
		const volunteers = await prisma.user.findMany({
			where: { role: 'VOLUNTEER' },
			include: {
				location: true,
			}
		});

		if (!volunteers || volunteers.length === 0) {
			return res.status(404).json({ message: "No volunteers found." });
		}

		res.status(200).json(volunteers);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch volunteers.", error: error.message });
	}
};

// Get volunteer by ID
export const getVolunteerById = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Volunteer ID is required." });
	}

	try {
		const volunteer = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'VOLUNTEER'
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

		if (!volunteer) {
			return res.status(404).json({ message: "Volunteer not found." });
		}

		res.status(200).json(volunteer);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch volunteer.", error: error.message });
	}
};

// Get volunteer's reports summary
export const getVolunteerReports = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Volunteer ID is required." });
	}

	try {
		const volunteer = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'VOLUNTEER'
			}
		});

		if (!volunteer) {
			return res.status(404).json({ message: "Volunteer not found." });
		}

		const [healthReports, waterReports] = await Promise.all([
			prisma.healthReport.findMany({
				where: { userCognitoId: volunteer.userCognitoId },
				include: {
					location: {
						select: { address: true, city: true }
					}
				},
				orderBy: { createdAt: 'desc' }
			}),
			prisma.waterQualityReport.findMany({
				where: { userId: volunteer.id },
				include: {
					location: {
						select: { address: true, city: true }
					}
				},
				orderBy: { createdAt: 'desc' }
			})
		]);

		const summary = {
			volunteer: {
				id: volunteer.id,
				name: volunteer.name,
				email: volunteer.email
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
		res.status(500).json({ message: "Failed to fetch volunteer reports.", error: error.message });
	}
};

// Get alerts for volunteer
export const getVolunteerAlerts = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Volunteer ID is required." });
	}

	try {
		const volunteer = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'VOLUNTEER'
			}
		});

		if (!volunteer) {
			return res.status(404).json({ message: "Volunteer not found." });
		}

		const alerts = await prisma.alert.findMany({
			where: {
				notifiedUsers: {
					some: { id: volunteer.id }
				}
			},
			orderBy: { createdAt: 'desc' }
		});

		res.status(200).json(alerts);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch volunteer alerts.", error: error.message });
	}
};


