import { Request, Response } from "express";
import { Prisma, PrismaClient } from "@prisma/client";
import axios from "axios";
import { getConstituencyByCoordinates } from "../services/constituencyService";

const prisma = new PrismaClient();

export const createHealthOfficial = async (req: Request, res: Response) => {
  try {
    const {
      cognitoId,
      name,
      email,
      role,
      phoneNumber,
      address,
      city,
      state,
      postalCode,
    } = req.body;

    if (
      !cognitoId ||
      !name ||
      !email ||
      !phoneNumber ||
      !role ||
      !address ||
      !city ||
      !state ||
      !postalCode
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }
    // Check if user with same email or phone number already exists
    const existingUser = await prisma.healthOfficial.findFirst({
      where: {
        email: email,
      },
    });

    if (existingUser) {
      return res.status(409).json({
        message:
          "Health Official with same email or phone number already exists.",
      });
    }

    const country = "India";

    // Geocoding - Method 1: Combined query
    const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
      {
        q: `${address}, ${city}, ${state}, ${country}, ${postalCode}`,
        format: "json",
        limit: "1",
        addressdetails: "1",
      }
    ).toString()}`;

    // Method 2: Structured query (alternative approach)
    const geocodingUrl2 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
      {
        street: address,
        city: city,
        state: state,
        country: country,
        postalcode: postalCode,
        format: "json",
        limit: "5",
        addressdetails: "1",
      }
    ).toString()}`;

    console.log("Starting geocoding...");
    let geocodingResponse = await axios.get(geocodingUrl1, {
      headers: {
        "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
        "Accept-Language": "en",
      },
    });

    if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
      console.log("Trying structured query...");
      geocodingResponse = await axios.get(geocodingUrl2, {
        headers: {
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
          "Accept-Language": "en",
        },
      });
    }

    if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
      console.log("Trying city-level geocoding...");
      const fallbackUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
        {
          q: `${city}, ${state}, ${country}`,
          format: "json",
          limit: "1",
        }
      ).toString()}`;

      geocodingResponse = await axios.get(fallbackUrl, {
        headers: {
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
          "Accept-Language": "en",
        },
      });
    }

    const result = geocodingResponse.data[0];

    if (!result || !result.lon || !result.lat) {
      throw new Error(
        `Geocoding failed for address: ${address}, ${city}, ${state}`
      );
    }

    const longitude = parseFloat(result.lon);
    const latitude = parseFloat(result.lat);

    console.log(`Geocoded coordinates: ${latitude}, ${longitude}`);
    console.log(`Display name: ${result.display_name}`);

    // Basic coordinate validation
    if (
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      throw new Error("Invalid coordinates returned from geocoding service");
    }

    //Get cluster
    const clusterDetails = getConstituencyByCoordinates(latitude, longitude);
    console.log("Cluster details:", clusterDetails);

    //search for LocationCluster in db and link with location
    let locationCluster = null;
    if (clusterDetails && clusterDetails.constituency) {
      locationCluster = await prisma.locationCluster.findFirst({
        where: { name: clusterDetails.constituency },
      });
    }

    if (!locationCluster) {
      throw new Error(
        `No location cluster found for constituency: ${
          clusterDetails?.constituency || "unknown"
        }. Proceeding without cluster association.`
      );
    }

    // Create location with better error handling
    console.log("Creating location...");
    let location;
    try {
      const clusterId = locationCluster.id;
      const locationResult = await prisma.$queryRaw<any[]>`
            INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
            VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
                ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326),  NOW(), NOW())
            RETURNING id, address, city, state, country, "postalCode";
            `;
      location = locationResult[0];
      console.log("Location created successfully:", location);
      const newCount = locationCluster.count + 1;

      // Update cluster count if applicable
      if (locationCluster) {
        await prisma.locationCluster.update({
          where: { id: locationCluster.id },
          data: { count: newCount },
        });
        console.log(
          `Updated cluster ${locationCluster.name} count to ${newCount}`
        );
      }
    } catch (locationError: any) {
      console.error("Location creation error:", locationError);
      throw new Error(`Failed to create location: ${locationError.message}`);
    }

    // Create new health official
    const newHealthOfficial = await prisma.healthOfficial.create({
      data: {
        cognitoId: cognitoId,
        name,
        email,
        phone: phoneNumber,
        role,
        clusterId: locationCluster.id,
        locationId: location.id,
      },
    });

    res.status(201).json(newHealthOfficial);
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to create health official.",
      error: error.message,
    });
  }
};

export const updateHealthOfficialOnboarding = async (
  req: Request,
  res: Response
) => {
  try {
    const { cognitoId } = req.params;

    if (!cognitoId) {
      return res
        .status(400)
        .json({ message: "Health official ID is required." });
    }

    const healthOfficial = await prisma.healthOfficial.findUnique({
      where: { cognitoId: String(cognitoId) },
    });

    if (!healthOfficial) {
      return res.status(404).json({ message: "Health official not found." });
    }

    const {
      abhaId,
      licenseNumber,
      hospitalName,
      address,
      state,
      city,
      postalCode,
      bedsAvailable,
      specialization,
      doctorsAvailable,
      emergencyContact,
      emergencyWardsAvailable,
    } = req.body;

    // Only validate required fields (address fields are required)
    if (!address || !state || !city || !postalCode) {
      return res.status(400).json({
        message: "Address, state, city, and postal code are required.",
      });
    }

    const country = "India";

    // Geocoding - Method 1: Combined query
    const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
      {
        q: `${address}, ${city}, ${state}, ${country}, ${postalCode}`,
        format: "json",
        limit: "1",
        addressdetails: "1",
      }
    ).toString()}`;

    // Method 2: Structured query (alternative approach)
    const geocodingUrl2 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
      {
        street: address,
        city: city,
        state: state,
        country: country,
        postalcode: postalCode,
        format: "json",
        limit: "5",
        addressdetails: "1",
      }
    ).toString()}`;

    console.log("Starting geocoding...");
    let geocodingResponse = await axios.get(geocodingUrl1, {
      headers: {
        "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
        "Accept-Language": "en",
      },
    });

    if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
      console.log("Trying structured query...");
      geocodingResponse = await axios.get(geocodingUrl2, {
        headers: {
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
          "Accept-Language": "en",
        },
      });
    }

    if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
      console.log("Trying city-level geocoding...");
      const fallbackUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
        {
          q: `${city}, ${state}, ${country}`,
          format: "json",
          limit: "1",
        }
      ).toString()}`;

      geocodingResponse = await axios.get(fallbackUrl, {
        headers: {
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
          "Accept-Language": "en",
        },
      });
    }

    const result = geocodingResponse.data[0];

    if (!result || !result.lon || !result.lat) {
      throw new Error(
        `Geocoding failed for address: ${address}, ${city}, ${state}`
      );
    }

    const longitude = parseFloat(result.lon);
    const latitude = parseFloat(result.lat);

    console.log(`Geocoded coordinates: ${latitude}, ${longitude}`);
    console.log(`Display name: ${result.display_name}`);

    // Basic coordinate validation
    if (
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      throw new Error("Invalid coordinates returned from geocoding service");
    }

    // Create location with better error handling
    console.log("Creating location...");
    let location;
    try {
      const locationResult = await prisma.$queryRaw<any[]>`
						INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
						VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
								ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
						RETURNING id, address, city, state, country, "postalCode";
			  `;
      location = locationResult[0];
      console.log("Location created successfully:", location);
    } catch (locationError: any) {
      console.error("Location creation error:", locationError);
      throw new Error(`Failed to create location: ${locationError.message}`);
    }

    // Helper function to safely parse integers
    const safeParseInt = (value: any): number | undefined => {
      if (!value || value === "") return undefined;
      const parsed = parseInt(value);
      return isNaN(parsed) ? undefined : parsed;
    };

    const updatedHealthOfficial = await prisma.healthOfficial.update({
      where: { cognitoId: String(cognitoId) },
      data: {
        ...(abhaId && { abhaId }),
        ...(licenseNumber && { licenseNumber }),
        ...(hospitalName && { hospitalName }),
        ...(safeParseInt(bedsAvailable) !== undefined && {
          bedsAvailable: safeParseInt(bedsAvailable),
        }),
        ...(specialization && { specialization }),
        ...(safeParseInt(doctorsAvailable) !== undefined && {
          doctorsAvailable: safeParseInt(doctorsAvailable),
        }),
        ...(emergencyContact && { emergencyContact }),
        ...(safeParseInt(emergencyWardsAvailable) !== undefined && {
          emergencyWardsAvailable: safeParseInt(emergencyWardsAvailable),
        }),
        hospitalLocationId: location.id,
      },
    });

    res.status(200).json(updatedHealthOfficial);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to update health official.",
      error: errorMessage,
    });
  }
};

export const getHealthOfficialById = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;

    if (!cognitoId) {
      return res
        .status(400)
        .json({ message: "Health official ID is required." });
    }

    const healthOfficial = await prisma.healthOfficial.findUnique({
      where: { cognitoId: String(cognitoId) },
      include: { location: true, hospitalLocation: true },
    });

    if (!healthOfficial) {
      return res.status(404).json({ message: "Health official not found." });
    }

    return res.status(200).json(healthOfficial);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch health official.",
      error: errorMessage,
    });
  }
};

export const getHealthOfficialByFilter = async (
  req: Request,
  res: Response
) => {
  try {
    const { latitude, longitude } = req.query;
    if (!latitude || !longitude) {
      return res
        .status(400)
        .json({ message: "Latitude and Longitude are required." });
    }

    let whereConditions: Prisma.Sql[] = [];

    if (latitude && longitude) {
      const lat = parseFloat(latitude as string);
      const lng = parseFloat(longitude as string);
      const radiusInKilometers = 1000;
      const degrees = radiusInKilometers / 111; // Converts kilometers to degrees

      whereConditions.push(
        Prisma.sql`ST_DWithin(
          l.coordinates::geometry,
          ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326),
          ${degrees}
        )`
      );
    }

    const completeQuery = Prisma.sql`
      SELECT 
        u.*,
        json_build_object(
          'id', l.id,
          'address', l.address,
          'city', l.city,
          'state', l.state,
          'country', l.country,
          'postalCode', l."postalCode",
          'coordinates', json_build_object(
            'longitude', ST_X(l."coordinates"::geometry),
            'latitude', ST_Y(l."coordinates"::geometry)
          )
        ) as location
      FROM "HealthOfficial" u
      JOIN "Location" l ON u."locationId" = l.id
      ${
        whereConditions.length > 0
          ? Prisma.sql`WHERE ${Prisma.join(whereConditions, " AND ")}`
          : Prisma.empty
      }
    `;

    const users = await prisma.$queryRaw(completeQuery);
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching health officials by filter:", error);
    res.status(500).json({
      message: "Failed to fetch health officials by filter.",
    });
  }
};

export const deleteHealthOfficialById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ message: "Health official ID is required." });
    }

    const healthOfficial = await prisma.healthOfficial.delete({
      where: { id: Number(id) },
    });

    res.status(200).json({
      message: "Health official deleted successfully.",
      healthOfficial,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to delete health official.",
      error: errorMessage,
    });
  }
};

export const updateHealthOfficialById = async (req: Request, res: Response) => {
  try {
    //
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to update health official.",
      error: errorMessage,
    });
  }
};

export const getTotalCasesByState = async (req: Request, res: Response) => {
  try {
    const { state } = req.query;
    if (!state) {
      return res.status(400).json({ message: "State is required" });
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch total cases by state.",
      error: errorMessage,
    });
  }
};

export const getTotalCasesByCity = async (req: Request, res: Response) => {
  try {
    //
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch total cases by city.",
      error: errorMessage,
    });
  }
};

export const getUsersByDisease = async (req: Request, res: Response) => {
  try {
    //
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch users by disease.",
      error: errorMessage,
    });
  }
};

export const getHealthReportsOfUser = async (req: Request, res: Response) => {
  try {
    //
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch health reports of user.",
      error: errorMessage,
    });
  }
};

export const getTotalCasesByCluster = async (req: Request, res: Response) => {
  try {
    //
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch total cases by cluster.",
      error: errorMessage,
    });
  }
};

export const createTask = async (req: Request, res: Response) => {
  try {
    //
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to create task.",
      error: errorMessage,
    });
  }
};

export const getVolunteerByTaskId = async (req: Request, res: Response) => {
  try {
    //
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch volunteer by task ID.",
      error: errorMessage,
    });
  }
};

export const getTaskCreatedByHealthOfficial = async (
  req: Request,
  res: Response
) => {
  try {
    //
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch tasks created by health official.",
      error: errorMessage,
    });
  }
};

//Previous work on health officials (commented out)

// // Get all health officials
// export const getAllHealthOfficials = async (req: Request, res: Response) => {
// 	try {
// 		const healthOfficials = await prisma.user.findMany({
// 			where: { role: 'HEALTH_OFFICIAL' },
// 			include: {
// 				location: true,
// 			}
// 		});

// 		if (!healthOfficials || healthOfficials.length === 0) {
// 			return res.status(404).json({ message: "No health officials found." });
// 		}

// 		res.status(200).json(healthOfficials);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch health officials.", error: error.message });
// 	}
// };

// // Get health official by ID
// export const getHealthOfficialById = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Health official ID is required." });
// 	}

// 	try {
// 		const healthOfficial = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'HEALTH_OFFICIAL'
// 			},
// 			include: {
// 				location: true,
// 				reports: {
// 					orderBy: { createdAt: 'desc' }
// 				},
// 				waterReports: {
// 					orderBy: { createdAt: 'desc' }
// 				}
// 			}
// 		});

// 		if (!healthOfficial) {
// 			return res.status(404).json({ message: "Health official not found." });
// 		}

// 		res.status(200).json(healthOfficial);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch health official.", error: error.message });
// 	}
// };

// // Get health reports overview for health official
// export const getHealthReportsOverview = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Health official ID is required." });
// 	}

// 	try {
// 		const healthOfficial = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'HEALTH_OFFICIAL'
// 			}
// 		});

// 		if (!healthOfficial) {
// 			return res.status(404).json({ message: "Health official not found." });
// 		}

// 		// Get health reports in their location/area
// 		const healthReports = await prisma.healthReport.findMany({
// 			where: {
// 				locationId: healthOfficial.locationId || undefined
// 			},
// 			include: {
// 				user: {
// 					select: {
// 						id: true,
// 						name: true,
// 						email: true,
// 						phone: true
// 					}
// 				},
// 				location: true
// 			},
// 			orderBy: { createdAt: 'desc' },
// 			take: 20
// 		});

// 		// Get summary statistics
// 		const [totalReports, criticalReports, recentReports] = await Promise.all([
// 			prisma.healthReport.count({
// 				where: { locationId: healthOfficial.locationId || undefined }
// 			}),
// 			prisma.healthReport.count({
// 				where: {
// 					locationId: healthOfficial.locationId || undefined,
// 					severity: { gte: 8.0 }
// 				}
// 			}),
// 			prisma.healthReport.count({
// 				where: {
// 					locationId: healthOfficial.locationId || undefined,
// 					createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
// 				}
// 			})
// 		]);

// 		const overview = {
// 			healthOfficial: {
// 				id: healthOfficial.id,
// 				name: healthOfficial.name,
// 				email: healthOfficial.email
// 			},
// 			statistics: {
// 				totalReports,
// 				criticalReports,
// 				recentReports
// 			},
// 			reports: healthReports
// 		};

// 		res.status(200).json(overview);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch health reports overview.", error: error.message });
// 	}
// };

// // Get disease outbreak analysis for health official
// export const getDiseaseOutbreakAnalysis = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Health official ID is required." });
// 	}

// 	try {
// 		const healthOfficial = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'HEALTH_OFFICIAL'
// 			}
// 		});

// 		if (!healthOfficial) {
// 			return res.status(404).json({ message: "Health official not found." });
// 		}

// 		// Get disease frequency in their area
// 		const diseaseAnalysis = await prisma.healthReport.groupBy({
// 			by: ['diseasePred'],
// 			where: {
// 				locationId: healthOfficial.locationId || undefined,
// 				createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Last 30 days
// 			},
// 			_count: {
// 				diseasePred: true
// 			},
// 			orderBy: {
// 				_count: {
// 					diseasePred: 'desc'
// 				}
// 			}
// 		});

// 		// Get recent critical cases
// 		const criticalCases = await prisma.healthReport.findMany({
// 			where: {
// 				locationId: healthOfficial.locationId || undefined,
// 				severity: { gte: 8.0 },
// 				createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
// 			},
// 			include: {
// 				user: {
// 					select: {
// 						name: true,
// 						phone: true
// 					}
// 				},
// 				location: true
// 			},
// 			orderBy: { createdAt: 'desc' }
// 		});

// 		const analysis = {
// 			healthOfficial: {
// 				id: healthOfficial.id,
// 				name: healthOfficial.name
// 			},
// 			diseaseFrequency: diseaseAnalysis,
// 			criticalCases
// 		};

// 		res.status(200).json(analysis);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch disease outbreak analysis.", error: error.message });
// 	}
// };
