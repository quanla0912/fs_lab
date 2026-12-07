import prisma from "../../../../prisma/client";
import type { Employee } from "../types/employee";

export const employeeRepo = {
    getDepartments() {
        return prisma.department.findMany({
            // order employees by id so an edited employee keeps its place in the list
            include: { employees: { orderBy: { id: "asc" } } },
            orderBy: { name: "asc" },
        });
    },
    findDepartmentByName(name: string) {
        return prisma.department.findUnique({ where: { name } });
    },
    createEmployee(departmentId: number, employee: Employee, userId: string) {
        return prisma.employee.create({
            data: {
                firstName: employee.firstName,
                lastName: employee.lastName,
                departmentId,
                createdById: userId,
            },
        });
    },
    findEmployeeById(id: number) {
        return prisma.employee.findUnique({ where: { id } });
    },
    updateEmployee(id: number, departmentId: number, employee: Employee) {
        return prisma.employee.update({
            where: { id },
            data: {
                firstName: employee.firstName,
                // null clears the last name when it was removed in the edit form
                lastName: employee.lastName ?? null,
                departmentId,
            },
        });
    },
    deleteEmployee(id: number) {
        return prisma.employee.delete({ where: { id } });
    },
};

export default employeeRepo;
