import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const checkUser = async (clerkUser: any) => {
    try {
        // const loggedInUser = await prisma.user.findUnique({
        //     where: { clerkUserId: clerkUser.id },
        // });

        // if (loggedInUser) return loggedInUser;

        // const newUser = await prisma.user.create({
        //     data: {
        //         clerkUserId: clerkUser.id,
        //         userName: clerkUser.firstName,
        //         email: clerkUser.emailAddresses[0].emailAddress,
        //     },
        // });

        // return newUser;
    } catch (error) {
        console.error("Error in checkUser:", error);
        throw error;
    }
};
