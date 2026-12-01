import type { Role } from "../types/organization";

type ApiResponse<T> = { status: string; data: T; message?: string };

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/v1`;

export const organizationRepo = {
    async getRoles(): Promise<Role[]> {
        const res = await fetch(`${BASE_URL}/roles`);
        if (!res.ok) throw new Error("Failed to fetch roles");
        const json: ApiResponse<Role[]> = await res.json();
        return json.data;
    },

    // sessionToken: the logged-in user's Clerk token, sent so the backend can identify the user
    async createRole(role: Role, sessionToken: string): Promise<void> {
        const res = await fetch(`${BASE_URL}/roles`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // "Bearer <token>" is the standard format; clerkMiddleware on the backend reads it
                Authorization: `Bearer ${sessionToken}`,
            },
            body: JSON.stringify(role),
        });
        if (!res.ok) {
            const json = await res.json();
            throw new Error(json.error?.message ?? "Failed to create role");
        }
    },
};

export default organizationRepo;
