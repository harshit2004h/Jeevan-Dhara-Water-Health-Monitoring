import { Request, Response } from "express";
import { PrismaClient, TaskPriority, TaskType } from "@prisma/client";
import axios from "axios";
import { getConstituencyByCoordinates } from "../services/constituencyService";
const prisma = new PrismaClient();
export const createTask = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;
    const {
      name,
      description,
      type,
      priority,
      address,
      city,
      state,
      postalCode,
      volunteerRequired,
    } = req.body;

    if (
      !name ||
      !type ||
      !address ||
      !city ||
      !state ||
      !postalCode ||
      !volunteerRequired ||
      !cognitoId
    ) {
      return res.status(400).json({
        message:
          "Name, type, address, city, state, postalCode, volunteerRequired, and cognitoId are required.",
      });
    }

    // Verify health official exists
    const healthOfficial = await prisma.healthOfficial.findUnique({
      where: { cognitoId: String(cognitoId) },
    });

    if (!healthOfficial) {
      return res.status(404).json({ message: "Health official not found." });
    }

    const country = "India";

    // Geocoding process
    const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
      {
        q: `${address}, ${city}, ${state}, ${country}, ${postalCode}`,
        format: "json",
        limit: "1",
        addressdetails: "1",
      }
    ).toString()}`;

    let geocodingResponse = await axios.get(geocodingUrl1, {
      headers: {
        "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
        "Accept-Language": "en",
      },
    });

    if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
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

    // Get cluster details
    const clusterDetails = getConstituencyByCoordinates(latitude, longitude);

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
        }. Please ensure a valid cluster exists.`
      );
    }

    // Create location for task
    const locationResult = await prisma.$queryRaw<any[]>`
      INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
      VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
          ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
      RETURNING id, address, city, state, country, "postalCode";
    `;
    const location = locationResult[0];

    // Create the task
    const newTask = await prisma.task.create({
      data: {
        name,
        description,
        type: type as TaskType,
        priority: (priority as TaskPriority) || "MEDIUM",
        locationId: location.id,
        clusterId: locationCluster.id,
        healthOfficialId: cognitoId,
        volunteerRequired: parseInt(volunteerRequired),
        status: "ACTIVE",
      },
      include: {
        location: true,
        cluster: true,
        healthOfficial: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    res.status(201).json({
      message: "Task created successfully.",
      task: newTask,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to create task.",
      error: errorMessage,
    });
  }
};

export const getTasksByHealthOfficialId = async (
  req: Request,
  res: Response
) => {
  try {
    const { cognitoId } = req.params;
    const { status, type, priority } = req.query;

    if (!cognitoId) {
      return res
        .status(400)
        .json({ message: "Health official cognito ID is required." });
    }

    // Verify health official exists
    const healthOfficial = await prisma.healthOfficial.findUnique({
      where: { cognitoId: String(cognitoId) },
    });

    if (!healthOfficial) {
      return res.status(404).json({ message: "Health official not found." });
    }

    // Build where conditions
    let whereConditions: any = {
      healthOfficialId: String(cognitoId),
    };

    if (status) {
      whereConditions.status = (status as string).toUpperCase();
    }

    if (type) {
      whereConditions.type = (type as string).toUpperCase();
    }

    if (priority) {
      whereConditions.priority = (priority as string).toUpperCase();
    }

    const tasks = await prisma.task.findMany({
      where: whereConditions,
      include: {
        location: true,
        cluster: {
          select: {
            id: true,
            name: true,
            description: true,
            city: true,
            state: true,
          },
        },
        volunteer: {
          select: {
            id: true,
            cognitoId: true,
            name: true,
            email: true,
            phone: true,
            tasksCompleted: true,
          },
        },
        healthOfficial: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
      },
      orderBy: [{ priority: "desc" }, { createdAt: "desc" }],
    });

    // Categorize tasks by status
    const activeTasks = tasks.filter((task) => task.status === "ACTIVE");
    const completedTasks = tasks.filter((task) => task.status === "COMPLETED");
    const cancelledTasks = tasks.filter((task) => task.status === "CANCELLED");

    const summary = {
      total: tasks.length,
      active: activeTasks.length,
      completed: completedTasks.length,
      cancelled: cancelledTasks.length,
      needingVolunteers: activeTasks.filter(
        (task) => task.volunteerRequired > 0
      ).length,
      assignedTasks: activeTasks.filter((task) => task.volunteerId).length,
    };

    res.status(200).json({
      message: "Tasks fetched successfully.",
      summary,
      data: tasks,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch tasks created by health official.",
      error: errorMessage,
    });
  }
};

export const getTasksByClusterId = async (req: Request, res: Response) => {
  try {
    const { clusterId } = req.params;

    if (!clusterId) {
      return res.status(400).json({ message: "Cluster ID is required." });
    }

    const tasks = await prisma.task.findMany({
      where: {
        clusterId: Number(clusterId),
        status: "ACTIVE",
        volunteerRequired: { gt: 0 },
      },
      include: {
        location: true,
        healthOfficial: { select: { name: true, email: true, phone: true } },
      },
    });

    res.status(200).json(tasks);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return res.status(500).json({
      message: "Failed to fetch tasks by cluster.",
      error: errorMessage,
    });
  }
};

export const enrollInTask = async (req: Request, res: Response) => {
  try {
    const { taskId, cognitoId } = req.body;

    if (!taskId || !cognitoId) {
      return res
        .status(400)
        .json({ message: "taskId and cognitoId are required." });
    }

    // Get task and check if it exists and is available for enrollment
    const task = await prisma.task.findFirst({
      where: {
        id: Number(taskId),
      },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    if (task.status !== "ACTIVE") {
      return res.status(400).json({ message: "Task is not active." });
    }

    if (task.volunteerRequired <= 0) {
      return res.status(400).json({ message: "No volunteers required for this task." });
    }

    if (task.volunteerId) {
      return res.status(400).json({ message: "Task is already assigned to a volunteer." });
    }

    // Verify volunteer exists
    const volunteer = await prisma.volunteer.findUnique({
      where: { cognitoId: String(cognitoId) },
    });

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found." });
    }

    // Enroll volunteer in task
    const updatedTask = await prisma.task.update({
      where: {
        id: Number(taskId),
      },
      data: {
        volunteerId: cognitoId,
        volunteerRequired: { decrement: 1 },
      },
      include: {
        volunteer: true,
        location: true,
        healthOfficial: { select: { name: true, email: true, phone: true } },
      },
    });

    res
      .status(200)
      .json({ message: "Enrolled in task successfully.", task: updatedTask });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return res
      .status(500)
      .json({ message: "Failed to enroll in task", error: errorMessage });
  }
};

export const getTasksByVolunteerId = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;

    if (!cognitoId) {
      return res.status(400).json({ message: "Cognito ID is required." });
    }

    const tasks = await prisma.task.findMany({
      where: {
        volunteerId: String(cognitoId),
      },
      include: {
        location: true,
        healthOfficial: { select: { name: true, email: true, phone: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    res.status(200).json(tasks);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return res
      .status(500)
      .json({ message: "Failed to fetch tasks.", error: errorMessage });
  }
};

export const completeTaskByVolunteerId = async (
  req: Request,
  res: Response
) => {
  try {
    const { taskId, cognitoId } = req.body;
    if (!taskId || !cognitoId) {
      return res
        .status(400)
        .json({ message: "taskId and cogntioId are required." });
    }

    const task = await prisma.task.findFirst({
      where: {
        id: Number(taskId),
        volunteerId: cognitoId,
      },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found for volunteer." });
    }

    if (task.status !== "ACTIVE") {
      return res
        .status(400)
        .json({ message: "Only ACTIVE tasks can be completed." });
    }

    const updatedTask = await prisma.task.update({
      where: { id: Number(taskId) },
      data: {
        status: "COMPLETED",
        dateCompleted: new Date(),
      },
    });

    res
      .status(200)
      .json({ message: "Task completed successfully.", updatedTask });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return res
      .status(500)
      .json({ message: "Failed to complete task.", error: errorMessage });
  }
};