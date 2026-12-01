import { Role } from "../types/organization";
import organizationRepo from "../repositories/organizationRepo";
import { AppError } from "../error/errors";
import { HTTP_STATUS } from "../constants/httpConstant";

export const organizationService = {
    async getRoles() {
        return organizationRepo.getRoles();
    },

    // userId: the logged-in user creating the role (from the findOrCreateUser middleware)
    async createRole(role: Role, userId: string) {
        const existing = await organizationRepo.findRoleByName(role.role);
        if (!existing) {
            return organizationRepo.createRole(role, userId);
        }
        if (existing.firstName.trim() !== "") {
            const fullName = [existing.firstName, existing.lastName].filter(Boolean).join(" ");
            throw new AppError(
                `${existing.role} is already occupied by ${fullName}`,
                "ROLE_OCCUPIED",
                HTTP_STATUS.CONFLICT
            );
        }
        // role exists but is vacant: fill it, and record who filled it
        return organizationRepo.updateRole(existing.role, { ...role, role: existing.role }, userId);
    },
};

export default organizationService;
