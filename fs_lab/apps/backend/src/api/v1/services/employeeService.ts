import { Employee } from "../types/employee";
import employeeRepo from "../repositories/employeeRepo";
import { AppError } from "../error/errors";
import { HTTP_STATUS } from "../constants/httpConstant";

export const employeeService = {
    async getDepartments() {
        return employeeRepo.getDepartments();
    },

    async createEmployee(departmentName: string, employee: Employee, userId: string) {
        const department = await employeeRepo.findDepartmentByName(departmentName);

        if (!department) {
            throw new AppError(
                `Department ${departmentName} does not exist`,
                "DEPARTMENT_NOT_FOUND",
                HTTP_STATUS.NOT_FOUND
            );
        }

        return employeeRepo.createEmployee(department.id, employee, userId);
    },

    // admin only (checked by the requireAdmin middleware on the route)
    async updateEmployee(id: number, departmentName: string, employee: Employee) {
        await getExistingEmployee(id);

        const department = await employeeRepo.findDepartmentByName(departmentName);
        if (!department) {
            throw new AppError(
                `Department ${departmentName} does not exist`,
                "DEPARTMENT_NOT_FOUND",
                HTTP_STATUS.NOT_FOUND
            );
        }

        return employeeRepo.updateEmployee(id, department.id, employee);
    },

    // admin only (checked by the requireAdmin middleware on the route)
    async deleteEmployee(id: number) {
        await getExistingEmployee(id);
        return employeeRepo.deleteEmployee(id);
    },
};

// throws 404 if there is no employee with this id
async function getExistingEmployee(id: number) {
    const employee = await employeeRepo.findEmployeeById(id);
    if (!employee) {
        throw new AppError(
            `Employee with id ${id} does not exist`,
            "EMPLOYEE_NOT_FOUND",
            HTTP_STATUS.NOT_FOUND
        );
    }
    return employee;
}

export default employeeService;
