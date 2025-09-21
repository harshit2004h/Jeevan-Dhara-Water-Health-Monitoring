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

export type Specialization = typeof Specialization[keyof typeof Specialization];

// Health Official Onboarding Form Schema (Patch - name, email, phone already exist)
export const healthOfficialOnboardingSchema = z.object({
  // Health Official specific fields
  licenseNumber: z.string().optional().or(z.literal("")),
  hospitalName: z.string().optional().or(z.literal("")),
  hospitalLocationId: z.string().optional(),
  bedsAvailable: z.string().optional(),
  specialization: z.array(z.enum([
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
    "OTHER"
  ])),
  doctorsAvailable: z.string().optional(),
  emergencyContact: z.string().optional().or(z.literal("")),
  emergencyWardsAvailable: z.string().optional(),
  abhaId: z.string().optional().or(z.literal("")),
  
  // Location fields
  address: z.string().min(5, "Address must be at least 5 characters").max(500, "Address must be less than 500 characters"),
  city: z.string().min(2, "City must be at least 2 characters").max(100, "City must be less than 100 characters"),
  state: z.string().min(2, "State must be at least 2 characters").max(100, "State must be less than 100 characters"),
  postalCode: z.string().min(5, "Postal code must be at least 5 characters").max(10, "Postal code must be less than 10 characters"),
});

export type HealthOfficialOnboardingForm = z.infer<typeof healthOfficialOnboardingSchema>;
