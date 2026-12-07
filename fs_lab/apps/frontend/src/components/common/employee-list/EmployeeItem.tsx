import { useState } from "react";
import { Show } from "@clerk/react";
import type { EmployeeItemProps } from "../../../types/employee";
import getFullName from "../../../utils/getFullName";
import useSessionToken from "../../../hooks/useSessionToken";
import employeeService from "../../../services/employeeService";
import EmployeeEditForm from "./EmployeeEditForm";

export function EmployeeItem({ employee, departmentName, departmentNames, onEmployeeChanged }: EmployeeItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [error, setError] = useState("");
    const requireSessionToken = useSessionToken();

    async function handleDelete() {
        if (employee.id === undefined) {
            return;
        }
        if (!window.confirm(`Delete ${getFullName(employee)}?`)) {
            return;
        }

        try {
            const sessionToken = await requireSessionToken();
            await employeeService.deleteEmployee(employee.id, sessionToken);
            onEmployeeChanged();
        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to delete employee");
        }
    }

    if (isEditing) {
        return (
            <li>
                <EmployeeEditForm
                    employee={employee}
                    departmentName={departmentName}
                    departmentNames={departmentNames}
                    onSaved={() => {
                        setIsEditing(false);
                        onEmployeeChanged();
                    }}
                    onCancel={() => setIsEditing(false)}
                />
            </li>
        );
    }

    return (
        <li>
            <div className="list-item_row">
                <span>{getFullName(employee)}</span>

                {/* only org admins see these buttons; the backend checks the role again */}
                <Show when={{ role: "org:admin" }}>
                    <span className="admin-actions">
                        <button type="button" onClick={() => setIsEditing(true)}>Edit</button>
                        <button type="button" className="admin-actions_delete" onClick={handleDelete}>Delete</button>
                    </span>
                </Show>
            </div>
            {error && <p className="form-error">{error}</p>}
        </li>
    );
}

export default EmployeeItem;
