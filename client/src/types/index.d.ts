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
    HEALTH_OFFICIAL = "HEALTH_OFFICIAL",
  }

  enum Disease {
    CHOLERA = "CHOLERA",
    HEPATITIS_E = "HEPATITIS_E",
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

  interface AuthUserPayload {
    cognitoInfo: AuthUser;
    userInfo: User;
    userRole: JsonObject | JsonPrimitive | JsonArray;
    userAddress: JsonObject | JsonPrimitive | JsonArray;
    userCity: JsonObject | JsonPrimitive | JsonArray;
    userState: JsonObject | JsonPrimitive | JsonArray;
    postalcode: JsonObject | JsonPrimitive | JsonArray;
    userPhone: JsonObject | JsonPrimitive | JsonArray;
  }
}

export {};
