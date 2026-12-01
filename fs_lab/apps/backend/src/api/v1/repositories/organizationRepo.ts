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
};

export default organizationRepo;
