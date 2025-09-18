import { MotionProps as OriginalMotionProps } from "framer-motion";

declare module "framer-motion" {
  interface MotionProps extends OriginalMotionProps {
    className?: string;
  }
}

declare global {
  enum Role {
    VOLUNTEER = "VOLUNTEER",
    COMMUNITY_USER = "COMMUNITY_USER",
    ADMIN = "ADMIN",
    NGO = "NGO",
    HEALTH_OFFICIAL = "HEALTH_OFFICIAL",
  }

  enum Disease {
    CHOLERA = "CHOLERA",
    DYSENTERY = "DYSENTERY",
    TYPHOID = "TYPHOID",
    HEPATITIS_A = "HEPATITIS_A",
    GIARDIASIS = "GIARDIASIS",
    CRYPTOSPORIDIOSIS = "CRYPTOSPORIDIOSIS",
    OTHER = "OTHER",
  }

  enum Severity {
    LOW = "LOW",
    MEDIUM = "MEDIUM",
    HIGH = "HIGH",
    CRITICAL = "CRITICAL",
  }

  interface User {
    cognitoInfo: AuthUser;
    userInfo: Volunteer | CommunityUser | Admin | NGO | HealthOfficial;
    userRole: JsonObject | JsonPrimitive | JsonArray;
  }
}

export {};
