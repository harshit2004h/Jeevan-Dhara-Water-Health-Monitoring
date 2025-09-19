import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Get all admins
export const getAllAdmins = async (req: Request, res: Response) => {
	try {
		const admins = await prisma.user.findMany({
			where: { role: 'ADMIN' },
			include: {
				location: true
			}
		});

		if (!admins || admins.length === 0) {
			return res.status(404).json({ message: "No admins found." });
		}

		res.status(200).json(admins);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch admins.", error: error.message });
	}
};

// Get admin by ID
export const getAdminById = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "Admin ID is required." });
	}

	try {
		const admin = await prisma.user.findFirst({
			where: { 
				id: Number(id),
				role: 'ADMIN'
			},
			include: {
				location: true,
				reports: {
					orderBy: { createdAt: 'desc' },
					take: 10
				},
				waterReports: {
					orderBy: { createdAt: 'desc' },
					take: 10
				},
				alerts: {
					orderBy: { createdAt: 'desc' },
					take: 10
				}
			}
		});

		if (!admin) {
			return res.status(404).json({ message: "Admin not found." });
		}

		res.status(200).json(admin);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch admin.", error: error.message });
	}
};


// Get system overview (admin dashboard)
export const getSystemOverview = async (req: Request, res: Response) => {
	try {
		// Get counts of all entities in the system
		const [
			totalUsers,
			totalVolunteers,
			totalHealthOfficials,
			totalCommunityUsers,
			totalAdmins,
			totalHealthReports,
			totalWaterReports,
			totalAlerts,
			totalLocations
		] = await Promise.all([
			prisma.user.count(),
			prisma.user.count({ where: { role: 'VOLUNTEER' } }),
			prisma.user.count({ where: { role: 'HEALTH_OFFICIAL' } }),
			prisma.user.count({ where: { role: 'COMMUNITY_USER' } }),
			prisma.user.count({ where: { role: 'ADMIN' } }),
			prisma.healthReport.count(),
			prisma.waterQualityReport.count(),
			prisma.alert.count(),
			prisma.location.count()
		]);



		// Get recent activity
		const recentHealthReports = await prisma.healthReport.findMany({
			orderBy: { createdAt: 'desc' },
			take: 5,
			include: {
				user: {
					select: { name: true, email: true }
				},
				location: {
					select: { address: true, city: true }
				}
			}
		});

		const recentAlerts = await prisma.alert.findMany({
			orderBy: { createdAt: 'desc' },
			take: 5
		});

		const overview = {
			statistics: {
				users: {
					total: totalUsers,
					volunteers: totalVolunteers,
					healthOfficials: totalHealthOfficials,
					communityUsers: totalCommunityUsers,
					admins: totalAdmins
				},
				reports: {
					healthReports: totalHealthReports,
					waterReports: totalWaterReports
				},
				alerts: totalAlerts,
				locations: totalLocations
			},
			recentActivity: {
				healthReports: recentHealthReports,
				alerts: recentAlerts
			}
		};

		res.status(200).json(overview);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch system overview.", error: error.message });
	}
};

// Get user management data
export const getUserManagement = async (req: Request, res: Response) => {
	try {
		const users = await prisma.user.findMany({
			include: {
				location: {
					select: {
						address: true,
						city: true,
						state: true
					}
				},
				_count: {
					select: {
						reports: true,
						waterReports: true
					}
				}
			},
			orderBy: { createdAt: 'desc' }
		});

        if(!users || users.length === 0) {
            return res.status(404).json({ message: "No users found." });
        }

		res.status(200).json(users);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch user management data.", error: error.message });
	}
};

// Get reports management data
export const getReportsManagement = async (req: Request, res: Response) => {
	try {
		const [healthReports, waterReports] = await Promise.all([
			prisma.healthReport.findMany({
				include: {
					user: {
						select: { name: true, email: true, phone: true }
					},
					location: {
						select: { address: true, city: true, state: true }
					}
				},
				orderBy: { createdAt: 'desc' },
				take: 50
			}),
			prisma.waterQualityReport.findMany({
				include: {
					user: {
						select: { name: true, email: true, phone: true }
					},
					location: {
						select: { address: true, city: true, state: true }
					}
				},
				orderBy: { createdAt: 'desc' },
				take: 50
			})
		]);

        if((!healthReports || healthReports.length === 0) && (!waterReports || waterReports.length === 0)) {
            return res.status(404).json({ message: "No reports found." });
        }

		res.status(200).json({
			healthReports,
			waterReports
		});
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch reports management data.", error: error.message });
	}
};

// Get alerts management data
export const getAlertsManagement = async (req: Request, res: Response) => {
	try {
		const alerts = await prisma.alert.findMany({
			include: {
				notifiedUsers: {
					select: {
						id: true,
						name: true,
						email: true,
						phone: true
					}
				}
			},
			orderBy: { createdAt: 'desc' }
		});

        if(!alerts || alerts.length === 0) {
            return res.status(404).json({ message: "No alerts found." });
        }

		res.status(200).json(alerts);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch alerts management data.", error: error.message });
	}
};

// Update user role (admin function)

// export const updateUserRole = async (req: Request, res: Response) => {
// 	const { userId, newRole } = req.body;

// 	if (!userId || !newRole) {
// 		return res.status(400).json({ message: "User ID and new role are required." });
// 	}

// 	// Validate role
// 	const validRoles = ['VOLUNTEER', 'COMMUNITY_USER', 'NGO', 'HEALTH_OFFICIAL', 'ADMIN'];
// 	if (!validRoles.includes(newRole)) {
// 		return res.status(400).json({ message: "Invalid role provided." });
// 	}

// 	try {
// 		const updatedUser = await prisma.user.update({
// 			where: { id: Number(userId) },
// 			data: { role: newRole },
// 			include: {
// 				location: true
// 			}
// 		});

// 		res.status(200).json(updatedUser);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to update user role.", error: error.message });
// 	}
// };
