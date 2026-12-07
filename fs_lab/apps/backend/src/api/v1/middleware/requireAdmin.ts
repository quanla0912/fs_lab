import { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import { AuthorizationError } from "../error/errors";

/**
 * Only lets organization administrators continue to the next middleware/controller.
 * Must be used AFTER findOrCreateUser, so a logged-out user gets 401 (not 403).
 *
 * - Clerk puts the user's role in their active organization into the session token
 * - has({ role: "org:admin" }) is true only if that role is Admin
 * - Responds 403 (via errorHandler) for logged-in users who are not admins,
 *   including admins who have not selected the organization (no active org = no role)
 *
 * see https://clerk.com/docs/guides/organizations/overview
 */
export const requireAdmin = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    const { has } = getAuth(req);

    if (!has({ role: "org:admin" })) {
        return next(new AuthorizationError("Only administrators can modify or delete entries"));
    }

    next();
};

export default requireAdmin;
