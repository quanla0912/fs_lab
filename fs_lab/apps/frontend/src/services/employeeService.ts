import employeeRepo from "../repositories/employeeRepo";
import type { Department, Employee } from "../types/employee";

export const employeeService = {
    getDepartments(): Promise<Department[]> {
        return employeeRepo.getDepartments();
    },

    validateFirstName(firstName: string): string {
        if(firstName.trim().length < 3) {
            return "First name must be at least 3 characters";
        }
        return "";
    },
    
    createEmployee(departmentName: string, employee: Employee, sessionToken: string): Promise<void> {
        return employeeRepo.createEmployee(departmentName, employee, sessionToken);
    },

    updateEmployee(id: number, departmentName: string, employee: Employee, sessionToken: string): Promise<void> {
        return employeeRepo.updateEmployee(id, departmentName, employee, sessionToken);
    },

    deleteEmployee(id: number, sessionToken: string): Promise<void> {
        return employeeRepo.deleteEmployee(id, sessionToken);
    },
}

export default employeeService;