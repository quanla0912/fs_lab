import prisma from "../../../../prisma/client";
import type { Prisma, User } from "@prisma/client";

/**
 * Find a user by their Clerk user id.
 * Returns null if the user is not in the database yet.
 */
export async function getUserById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
}

/**
 * Add a user to the database.
 * The id must be the Clerk user id (e.g. "user_2abc...").
 */
export async function createUser(data: Prisma.UserCreateInput): Promise<User> {
    return prisma.user.create({ data });
}
