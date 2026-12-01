import { Router } from "express";
import organizationController from "../controllers/organizationController";
import { validateRequest } from "../middleware/validate";
import { findOrCreateUser } from "../middleware/findOrCreateUser";
import { createRoleSchema } from "../validation/organizationSchemas";

const router = Router();

// public: anyone can view the list
router.get("/roles", organizationController.getRoles);

// protected: only logged-in users can add a role
router.post(
    "/roles",
    findOrCreateUser,
    validateRequest({ body: createRoleSchema }),
    organizationController.createRole
);

export default router;
