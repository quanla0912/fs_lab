import * as userRepo from "../repositories/userRepo";
import type { Prisma, User } from "@prisma/client";

/**
 * Get a user from the database by their Clerk user id.
 */
export async function getUserById(id: string): Promise<User | null> {
    return userRepo.getUserById(id);
}

/**
 * Save a new user (identified by their Clerk user id) to the database.
 */
export async function createUser(data: Prisma.UserCreateInput): Promise<User> {
    return userRepo.createUser(data);
}
