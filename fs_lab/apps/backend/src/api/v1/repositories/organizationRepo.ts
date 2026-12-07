import prisma from "../../../../prisma/client";
import type { Role } from "../types/organization";

export const organizationRepo = {
    getRoles() {
        return prisma.role.findMany({ orderBy: { id: "asc" } });
    },
    findRoleByName(roleName: string) {
        return prisma.role.findFirst({
            where: { role: { equals: roleName.trim(), mode: "insensitive" } },
        });
    },
    // userId: the Clerk id of the logged-in user creating this role
    createRole(role: Role, userId: string) {
        return prisma.role.create({ data: { ...role, createdById: userId } });
    },
    // userId: the logged-in user filling this vacant role
    updateRole(roleName: string, updatedRole: Role, userId: string) {
        return prisma.role.update({
            where: { role: roleName },
            data: { ...updatedRole, createdById: userId },
        });
    },
    findRoleById(id: number) {
        return prisma.role.findUnique({ where: { id } });
    },
    // admin edit: replaces every field, keeps the original createdById
    updateRoleById(id: number, role: Role) {
        return prisma.role.update({
            where: { id },
            data: {
                role: role.role,
                firstName: role.firstName,
                // null clears optional fields that were removed in the edit form
                lastName: role.lastName ?? null,
                pronouns: role.pronouns ?? null,
            },
        });
    },
    deleteRole(id: number) {
        return prisma.role.delete({ where: { id } });
    },
};

export default organizationRepo;
