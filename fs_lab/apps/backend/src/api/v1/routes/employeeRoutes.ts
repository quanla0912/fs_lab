import { Router } from "express";
import employeeController from "../controllers/employeeController";
import { validateRequest } from "../middleware/validate";
import { findOrCreateUser } from "../middleware/findOrCreateUser";
import { requireAdmin } from "../middleware/requireAdmin";
import { createEmployeeSchema, updateEmployeeSchema } from "../validation/employeeSchemas";
import { idParamSchema } from "../validation/commonSchemas";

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

// admin only: findOrCreateUser -> 401 if logged out, requireAdmin -> 403 if not an admin
router.put(
    "/employees/:id",
    findOrCreateUser,
    requireAdmin,
    validateRequest({ params: idParamSchema, body: updateEmployeeSchema }),
    employeeController.updateEmployee
);

router.delete(
    "/employees/:id",
    findOrCreateUser,
    requireAdmin,
    validateRequest({ params: idParamSchema }),
    employeeController.deleteEmployee
);

export default router;
