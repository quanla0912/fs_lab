import { User } from "@prisma/client";
import * as userService from "../services/userService";
import { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import { AuthenticationError } from "../error/errors";

/**
 * Only lets logged-in users continue to the next middleware/controller.
 * - Gets the userId from the Clerk session token in the Authorization header
 * - Responds 401 (via errorHandler) if there is no logged-in user
 * - If the user does not exist in the back-end database yet, adds them
 * - Stores the userId on req.userId for controllers to use
 */
export const findOrCreateUser = async(
    req: Request,
    _res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // clerk getAuth method authenticates user against HTTP request Authorization header
        const auth = getAuth(req);
        const userId = auth.userId;

        // no valid session token -> user is not logged in -> stop here with a 401
        if(!userId) {
            return next(new AuthenticationError("You must be logged in"));
        }

        // keep our User table in sync with Clerk: create the user the first time we see them
        let backendUser: User | null = await userService.getUserById(userId);
        if(!backendUser) {
            backendUser = await userService.createUser({ id: userId });
        }

        // make the userId available to the controller (e.g. to save createdById)
        req.userId = userId;
        next();
    } catch(error) {
        next(error);
    }
}
