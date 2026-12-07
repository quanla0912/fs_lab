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

    // admin only (checked by the requireAdmin middleware on the route)
    async updateRole(id: number, role: Role) {
        await getExistingRole(id);

        // role names are unique: renaming to a name another role already uses is a conflict
        const sameName = await organizationRepo.findRoleByName(role.role);
        if (sameName && sameName.id !== id) {
            throw new AppError(
                `Role ${sameName.role} already exists`,
                "ROLE_EXISTS",
                HTTP_STATUS.CONFLICT
            );
        }

        return organizationRepo.updateRoleById(id, role);
    },

    // admin only (checked by the requireAdmin middleware on the route)
    async deleteRole(id: number) {
        await getExistingRole(id);
        return organizationRepo.deleteRole(id);
    },
};

// throws 404 if there is no role with this id
async function getExistingRole(id: number) {
    const role = await organizationRepo.findRoleById(id);
    if (!role) {
        throw new AppError(
            `Role with id ${id} does not exist`,
            "ROLE_NOT_FOUND",
            HTTP_STATUS.NOT_FOUND
        );
    }
    return role;
}

export default organizationService;
