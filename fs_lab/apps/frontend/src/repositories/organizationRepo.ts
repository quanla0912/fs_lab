import type { Role } from "../types/organization";
import readApiError from "./readApiError";

type ApiResponse<T> = { status: string; data: T; message?: string };

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/v1`;

export const organizationRepo = {
    async getRoles(): Promise<Role[]> {
        const res = await fetch(`${BASE_URL}/roles`);
        if (!res.ok) throw new Error("Failed to fetch roles");
        const json: ApiResponse<Role[]> = await res.json();
        return json.data;
    },

    async createRole(role: Role, sessionToken: string): Promise<void> {
        const res = await fetch(`${BASE_URL}/roles`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${sessionToken}`,
            },
            body: JSON.stringify(role),
        });
        if (!res.ok) {
            const json = await res.json();
            throw new Error(json.error?.message ?? "Failed to create role");
        }
    },

    // admin only: the backend responds 403 if the user is not an org admin
    async updateRole(id: number, role: Role, sessionToken: string): Promise<void> {
        const res = await fetch(`${BASE_URL}/roles/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${sessionToken}`,
            },
            body: JSON.stringify({
                role: role.role,
                firstName: role.firstName,
                lastName: role.lastName ?? "",
                pronouns: role.pronouns ?? "",
            }),
        });
        if (!res.ok) throw await readApiError(res, "Failed to update role");
    },

    // admin only: the backend responds 403 if the user is not an org admin
    async deleteRole(id: number, sessionToken: string): Promise<void> {
        const res = await fetch(`${BASE_URL}/roles/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${sessionToken}` },
        });
        if (!res.ok) throw await readApiError(res, "Failed to delete role");
    },
};

export default organizationRepo;
