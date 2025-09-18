import { prisma } from "../prisma"

export const checkUser = async (clerkUser: any) => {
    try {
        const loggedInUser = await prisma.user.findUnique({
            where: { clerkId: clerkUser.id },
        });

        if (loggedInUser) return loggedInUser;

        const newUser = await prisma.user.create({
            data: {
                clerkId: clerkUser.id,
                name: clerkUser.firstName || "New User", // fallback if firstName is missing
                email: clerkUser.emailAddresses[0].emailAddress,
                password: "", // empty for now (you may not even need this if Clerk manages auth)
                phone: "",       // empty until user fills profile
                abhaId: "",      // empty until user fills profile
                age: 0,          // default 0, can update later

            },
        });

        return newUser;
    } catch (error) {
        console.error("Error in checkUser:", error);
        throw error;
    }
};
