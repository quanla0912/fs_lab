import { useEffect, useState } from "react";
import EmployeeList from "../common/employee-list/EmployeeList";
import EmployeeForm from "../common/employee-form/EmployeeForm";
import employeeService from "../../services/employeeService";
import type { Department } from "../../types/employee";
import { Show } from "@clerk/react";

export function EmployeesPage() {
    const [departments, setDepartments] = useState<Department[]>([]);

    function loadDepartments() {
        employeeService.getDepartments().then(setDepartments).catch(console.error);
    }

    useEffect(loadDepartments, []);

    return (
        <>
            {/* everyone can see the list; only org admins see Edit/Delete */}
            <EmployeeList departments={departments} onEmployeeChanged={loadDepartments} />

            {/* only logged-in users can see the add employee form */}
            <Show when="signed-in">
                {departments.length > 0 && (
                    <EmployeeForm
                        departmentNames={departments.map((department) => department.name)}
                        onEmployeeAdded={loadDepartments}
                    />
                )}
            </Show>
        </>
    );
}

export default EmployeesPage;
