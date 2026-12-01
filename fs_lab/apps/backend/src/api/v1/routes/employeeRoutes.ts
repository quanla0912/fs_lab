import { Router } from "express";
import employeeController from "../controllers/employeeController";
import { validateRequest } from "../middleware/validate";
import { findOrCreateUser } from "../middleware/findOrCreateUser";
import { createEmployeeSchema } from "../validation/employeeSchemas";

const router = Router();

// public: anyone can view the list
router.get("/departments", employeeController.getDepartments);

// protected: only logged-in users can add an employee
router.post(
    "/employees",
    findOrCreateUser,
    validateRequest({ body: createEmployeeSchema }),
    employeeController.createEmployee
);

export default router;
