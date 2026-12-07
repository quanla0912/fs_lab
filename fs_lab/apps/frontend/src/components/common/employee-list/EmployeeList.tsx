import type { EmployeeListProps } from "../../../types/employee";
import EmployeeItem from "./EmployeeItem";

export function EmployeeList({ departments, onEmployeeChanged }: EmployeeListProps) {
    const departmentNames = departments.map((department) => department.name);

    return (
        <main className="directory">
            {departments.map((department) => (
                <section key={department.name}>
                    <h2>{department.name}</h2>
                    <ul>
                        {department.employees.map((employee) => (
                            <EmployeeItem
                                key={employee.id}
                                employee={employee}
                                departmentName={department.name}
                                departmentNames={departmentNames}
                                onEmployeeChanged={onEmployeeChanged}
                            />
                        ))}
                    </ul>
                </section>
            ))}
        </main>
    );
}

export default EmployeeList;
