import { z } from "zod";

// Specialization enum values from Prisma schema
export const Specialization = {
  GENERAL_PRACTITIONER: "GENERAL_PRACTITIONER",
  PEDIATRICIAN: "PEDIATRICIAN",
  CARDIOLOGIST: "CARDIOLOGIST",
  NEUROLOGIST: "NEUROLOGIST",
  ORTHOPEDIST: "ORTHOPEDIST",
  DERMATOLOGIST: "DERMATOLOGIST",
  GASTROENTEROLOGIST: "GASTROENTEROLOGIST",
  PSYCHIATRIST: "PSYCHIATRIST",
  RADIOLOGIST: "RADIOLOGIST",
  ANESTHESIOLOGIST: "ANESTHESIOLOGIST",
  EMERGENCY_MEDICINE: "EMERGENCY_MEDICINE",
  INFECTIOUS_DISEASE: "INFECTIOUS_DISEASE",
  PUBLIC_HEALTH: "PUBLIC_HEALTH",
  OTHER: "OTHER",
} as const;

export type Specialization =
  (typeof Specialization)[keyof typeof Specialization];

// Health Official Onboarding Form Schema (Patch - name, email, phone already exist)
export const healthOfficialOnboardingSchema = z.object({
  // Health Official specific fields
  licenseNumber: z.string().optional().or(z.literal("")),
  hospitalName: z.string().optional().or(z.literal("")),
  hospitalLocationId: z.string().optional(),
  bedsAvailable: z.string().optional(),
  specialization: z.array(
    z.enum([
      "GENERAL_PRACTITIONER",
      "PEDIATRICIAN",
      "CARDIOLOGIST",
      "NEUROLOGIST",
      "ORTHOPEDIST",
      "DERMATOLOGIST",
      "GASTROENTEROLOGIST",
      "PSYCHIATRIST",
      "RADIOLOGIST",
      "ANESTHESIOLOGIST",
      "EMERGENCY_MEDICINE",
      "INFECTIOUS_DISEASE",
      "PUBLIC_HEALTH",
      "OTHER",
    ])
  ),
  doctorsAvailable: z.string().optional(),
  emergencyContact: z.string().optional().or(z.literal("")),
  emergencyWardsAvailable: z.string().optional(),
  abhaId: z.string().optional().or(z.literal("")),

  // Location fields
  address: z
    .string()
    .min(5, "Address must be at least 5 characters")
    .max(500, "Address must be less than 500 characters"),
  city: z
    .string()
    .min(2, "City must be at least 2 characters")
    .max(100, "City must be less than 100 characters"),
  state: z
    .string()
    .min(2, "State must be at least 2 characters")
    .max(100, "State must be less than 100 characters"),
  postalCode: z
    .string()
    .min(5, "Postal code must be at least 5 characters")
    .max(10, "Postal code must be less than 10 characters"),
});

export type HealthOfficialOnboardingForm = z.infer<
  typeof healthOfficialOnboardingSchema
>;

// Disease enum values from Prisma schema
export const Disease = {
  CHOLERA: "CHOLERA",
  HEPATITIS_E: "HEPATITIS_E",
  TYPHOID: "TYPHOID",
  HEPATITIS_A: "HEPATITIS_A",
  GIARDIASIS: "GIARDIASIS",
  CRYPTOSPORIDIOSIS: "CRYPTOSPORIDIOSIS",
  OTHER: "OTHER",
} as const;

export type Disease = (typeof Disease)[keyof typeof Disease];

// Health Report Schema - Updated to match new Prisma schema structure
export const healthReportSchema = z.object({
  // Basic demographics for prediction
  age: z.number().min(1, "Age is required").max(120, "Age must be valid"),
  gender: z.enum(["MALE", "FEMALE", "OTHER", "PREFER_NOT_TO_SAY"], {
    required_error: "Gender is required",
  }),

  // Symptoms array - matching the Symptoms enum from Prisma
  symptoms: z.array(z.enum([
    "ACIDITY", "CHILLS", "ITCHING", "JOINT_PAIN", "STOMACH_PAIN", "SUNKEN_EYES",
    "VOMITING", "DEHYDRATION", "FATIGUE", "ULCERS_ON_TONGUE", "YELLOWISH_SKIN",
    "DARK_URINE", "DIARRHOEA", "HIGH_FEVER", "WEIGHT_LOSS", "COUGH", "NAUSEA",
    "ABDOMINAL_PAIN", "CONSTIPATION", "LOSS_OF_APPETITE", "MILD_FEVER", 
    "BELLY_PAIN", "MUSCLE_PAIN", "STOMACH_BLEEDING"
  ])).min(1, "At least one symptom is required"),

  // Additional health info
  currentMedication: z.string().optional(),
  chronicConditions: z.array(z.string()).optional(),
  additionalNotes: z.string().optional(),
});

export type HealthReportSelfForm = z.infer<typeof healthReportSchema>;

// Water Quality Report Schema
export const waterQualityReportSchema = z.object({
  // Chemical Parameters - matching backend controller
  phLevel: z.number().min(0).max(14, "pH level must be between 0 and 14"),
  hardness: z.number().min(0, "Hardness must be non-negative"),
  solids: z.number().min(0, "Solids must be non-negative"),
  chloramines: z.number().min(0, "Chloramines must be non-negative"),
  sulfates: z.number().min(0, "Sulfates must be non-negative"),
  conductivity: z.number().min(0, "Conductivity must be non-negative"),
  organicCarbon: z.number().min(0, "Organic Carbon must be non-negative"),
  trihalomethanes: z.number().min(0, "Trihalomethanes must be non-negative"),
  turbidity: z.number().min(0, "Turbidity must be non-negative"),
  
  // Physical/Sensory Parameters
  waterTaste: z.enum([
    "NORMAL",
    "BITTER", 
    "SALTY",
    "METALLIC",
    "SWEET",
    "CHLORINE_TASTE",
    "EARTHY",
    "FISHY",
    "OTHER"
  ], {
    required_error: "Water taste is required",
  }),
  waterLooks: z.enum([
    "CLEAR",
    "CLOUDY",
    "DISCOLORED_YELLOW",
    "DISCOLORED_BROWN", 
    "DISCOLORED_RED",
    "GREENISH",
    "FOAMY",
    "PARTICLES_VISIBLE",
    "OTHER"
  ], {
    required_error: "Water appearance is required",
  }),
  waterSource: z.enum([
    "TAP_WATER",
    "WELL_WATER",
    "BOREHOLE",
    "SPRING_WATER",
    "RIVER_WATER",
    "LAKE_WATER",
    "RAINWATER",
    "BOTTLED_WATER",
    "TANKER_WATER",
    "OTHER"
  ], {
    required_error: "Water source is required",
  }),
  
  // Location Information
  address: z.string().min(5, "Address must be at least 5 characters").max(500, "Address must be less than 500 characters"),
  city: z.string().min(2, "City must be at least 2 characters").max(100, "City must be less than 100 characters"),
  state: z.string().min(2, "State must be at least 2 characters").max(100, "State must be less than 100 characters"),
  postalCode: z.string().min(5, "Postal code must be at least 5 characters").max(10, "Postal code must be less than 10 characters"),
  
  // Device Information
  deviceId: z.number().min(1, "Device ID must be a valid number"),
});

export type WaterQualityReportForm = z.infer<typeof waterQualityReportSchema>;

// Task Creation Schema
export const taskCreationSchema = z.object({
  name: z
    .string()
    .min(1, "Task name is required")
    .max(200, "Task name must be less than 200 characters"),
  description: z
    .string()
    .max(1000, "Description must be less than 1000 characters")
    .optional(),
  type: z.enum([
    "HEALTH_ASSESSMENT",
    "WATER_QUALITY_CHECK", 
    "DISEASE_OUTBREAK_INVESTIGATION",
    "COMMUNITY_EDUCATION",
    "EMERGENCY_RESPONSE",
    "DATA_COLLECTION",
    "EQUIPMENT_MAINTENANCE",
    "OTHER"
  ], {
    required_error: "Task type is required",
  }),
  priority: z.enum([
    "LOW",
    "MEDIUM", 
    "HIGH",
    "URGENT",
    "CRITICAL"
  ]).default("MEDIUM"),
  address: z
    .string()
    .min(5, "Address must be at least 5 characters")
    .max(500, "Address must be less than 500 characters"),
  city: z
    .string()
    .min(2, "City must be at least 2 characters")
    .max(100, "City must be less than 100 characters"),
  state: z
    .string()
    .min(2, "State must be at least 2 characters")
    .max(100, "State must be less than 100 characters"),
  postalCode: z
    .string()
    .min(5, "Postal code must be at least 5 characters")
    .max(10, "Postal code must be less than 10 characters"),
  volunteerRequired: z
    .number()
    .min(1, "At least 1 volunteer is required")
    .max(50, "Cannot require more than 50 volunteers")
    .default(1),
});

export type TaskCreationForm = z.infer<typeof taskCreationSchema>;
