import { Request, Response, NextFunction } from "express";
import employeeService from "../services/employeeService";
import { HTTP_STATUS } from "../constants/httpConstant";
import { successResponse } from "../models/responseModel";
import { AuthenticationError } from "../error/errors";

export const employeeController = {
    async getDepartments(_req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const departments = await employeeService.getDepartments();
            res.status(HTTP_STATUS.OK).json(successResponse(departments));
        } catch (error) {
            next(error);
        }
    },

    async createEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            if (!req.userId) {
                throw new AuthenticationError("You must be logged in");
            }

            const { department, ...employee } = req.body;
            const created = await employeeService.createEmployee(department, employee, req.userId);
            res.status(HTTP_STATUS.CREATED).json(successResponse(created));
        } catch (error) {
            next(error);
        }
    },

    // admin only: requireAdmin runs before this on the route
    async updateEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            // :id was validated as a positive integer by idParamSchema
            const id = Number(req.params.id);
            const { department, ...employee } = req.body;
            const updated = await employeeService.updateEmployee(id, department, employee);
            res.status(HTTP_STATUS.OK).json(successResponse(updated, "Employee updated"));
        } catch (error) {
            next(error);
        }
    },

    // admin only: requireAdmin runs before this on the route
    async deleteEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const id = Number(req.params.id);
            const deleted = await employeeService.deleteEmployee(id);
            res.status(HTTP_STATUS.OK).json(successResponse(deleted, "Employee deleted"));
        } catch (error) {
            next(error);
        }
    },
};

export default employeeController;
