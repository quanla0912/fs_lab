import { Request, Response, NextFunction } from "express";
import organizationService from "../services/organizationService";
import { HTTP_STATUS } from "../constants/httpConstant";
import { successResponse } from "../models/responseModel";
import { AuthenticationError } from "../error/errors";

export const organizationController = {
    async getRoles(_req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const roles = await organizationService.getRoles();
            res.status(HTTP_STATUS.OK).json(successResponse(roles));
        } catch (error) {
            next(error);
        }
    },

    async createRole(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            // set by the findOrCreateUser middleware; the check is a safety net
            // in case this controller is ever used on a route without that middleware
            if (!req.userId) {
                throw new AuthenticationError("You must be logged in");
            }

            const created = await organizationService.createRole(req.body, req.userId);
            res.status(HTTP_STATUS.CREATED).json(successResponse(created));
        } catch (error) {
            next(error);
        }
    },

    // admin only: requireAdmin runs before this on the route
    async updateRole(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            // :id was validated as a positive integer by idParamSchema
            const id = Number(req.params.id);
            const updated = await organizationService.updateRole(id, req.body);
            res.status(HTTP_STATUS.OK).json(successResponse(updated, "Role updated"));
        } catch (error) {
            next(error);
        }
    },

    // admin only: requireAdmin runs before this on the route
    async deleteRole(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const id = Number(req.params.id);
            const deleted = await organizationService.deleteRole(id);
            res.status(HTTP_STATUS.OK).json(successResponse(deleted, "Role deleted"));
        } catch (error) {
            next(error);
        }
    },
};

export default organizationController;
