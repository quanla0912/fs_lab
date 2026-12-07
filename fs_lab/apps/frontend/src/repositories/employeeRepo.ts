import type { Department, Employee } from "../types/employee";
import readApiError from "./readApiError";

type ApiResponse<T> = { status: string; data: T; message?: string };

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/v1`;

export const employeeRepo = {
    async getDepartments(): Promise<Department[]> {
        const res = await fetch(`${BASE_URL}/departments`);
        if (!res.ok) throw new Error("Failed to fetch departments");
        const json: ApiResponse<Department[]> = await res.json();
        return json.data;
    },

    async createEmployee(departmentName: string, employee: Employee, sessionToken: string): Promise<void> {
        const res = await fetch(`${BASE_URL}/employees`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${sessionToken}`,
            },
            body: JSON.stringify({ department: departmentName, ...employee }),
        });
        if (res.status === 401) throw new Error("You must be logged in to add an employee");
        if (!res.ok) throw new Error("Failed to create employee");
    },

    // admin only: the backend responds 403 if the user is not an org admin
    async updateEmployee(id: number, departmentName: string, employee: Employee, sessionToken: string): Promise<void> {
        const res = await fetch(`${BASE_URL}/employees/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${sessionToken}`,
            },
            body: JSON.stringify({
                department: departmentName,
                firstName: employee.firstName,
                lastName: employee.lastName ?? "",
            }),
        });
        if (!res.ok) throw await readApiError(res, "Failed to update employee");
    },

    // admin only: the backend responds 403 if the user is not an org admin
    async deleteEmployee(id: number, sessionToken: string): Promise<void> {
        const res = await fetch(`${BASE_URL}/employees/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${sessionToken}` },
        });
        if (!res.ok) throw await readApiError(res, "Failed to delete employee");
    },
};

export default employeeRepo;