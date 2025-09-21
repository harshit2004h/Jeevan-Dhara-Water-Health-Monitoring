/* eslint-disable @typescript-eslint/no-explicit-any */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { toast } from "sonner";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function cleanParams(params: Record<string, any>): Record<string, any> {
  return Object.fromEntries(
    Object.entries(params).filter(
      (
        [_, value] // eslint-disable-line @typescript-eslint/no-unused-vars
      ) =>
        value !== undefined &&
        value !== "any" &&
        value !== "" &&
        (Array.isArray(value) ? value.some((v) => v !== null) : value !== null)
    )
  );
}

type MutationMessages = {
  success?: string;
  error: string;
};

export const withToast = async <T>(
  mutationFn: Promise<T>,
  messages: Partial<MutationMessages>
) => {
  const { success, error } = messages;

  try {
    const result = await mutationFn;
    if (success) toast.success(success);
    return result;
  } catch (err) {
    if (error) toast.error(error);
    throw err;
  }
};

export const createNewUserInDatabase = async (
  user: any,
  userRole: string,
  userAddress: string,
  userCity: string,
  userState: string,
  postalcode: string,
  userPhone: string,
  userFullName: string,
  fetchWithBQ: any,
  idToken: any
) => {
  let userTemp: string, endpoint: string;
  if (userRole === "communityUser") {
    userTemp = "COMMUNITY_USER";
    endpoint = "/communityUser";
  } else if (userRole === "volunteer") {
    userTemp = "VOLUNTEER";
    endpoint = "/volunteer";
  } else if (userRole === "healthOfficial") {
    userTemp = "HEALTH_OFFICIAL";
    endpoint = "/healthOfficial";
  } else {
    userTemp = "ADMIN";
    endpoint = "/admin";
  }

  const createUserResponse = await fetchWithBQ({
    url: endpoint,
    method: "POST",
    body: {
      userCognitoId: user.userId,
      name: userFullName || user.username || "",
      email: idToken?.payload?.email || "",
      role: userTemp || "COMMUNITY_USER",
      phoneNumber: userPhone || "",
      address: userAddress || "",
      city: userCity || "",
      state: userState || "",
      postalCode: postalcode || "",
    },
  });

  if (createUserResponse.error) {
    throw new Error("Failed to create user record");
  }

  return createUserResponse;
};
