import { Router } from "express";
import organizationController from "../controllers/organizationController";
import { validateRequest } from "../middleware/validate";
import { findOrCreateUser } from "../middleware/findOrCreateUser";
import { requireAdmin } from "../middleware/requireAdmin";
import { createRoleSchema, updateRoleSchema } from "../validation/organizationSchemas";
import { idParamSchema } from "../validation/commonSchemas";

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

// admin only: findOrCreateUser -> 401 if logged out, requireAdmin -> 403 if not an admin
router.put(
    "/roles/:id",
    findOrCreateUser,
    requireAdmin,
    validateRequest({ params: idParamSchema, body: updateRoleSchema }),
    organizationController.updateRole
);

router.delete(
    "/roles/:id",
    findOrCreateUser,
    requireAdmin,
    validateRequest({ params: idParamSchema }),
    organizationController.deleteRole
);

export default router;
