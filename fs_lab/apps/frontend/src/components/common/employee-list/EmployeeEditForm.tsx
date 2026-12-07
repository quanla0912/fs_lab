import type { FormEvent } from "react";
import type { EmployeeEditFormProps } from "../../../types/employee";
import useFormInput from "../../../hooks/useFormInput";
import useSessionToken from "../../../hooks/useSessionToken";
import employeeService from "../../../services/employeeService";

// inline form shown in place of an employee when an admin clicks Edit
export function EmployeeEditForm({ employee, departmentName, departmentNames, onSaved, onCancel }: EmployeeEditFormProps) {
    // start with the employee's current values
    const firstName = useFormInput(employee.firstName);
    const lastName = useFormInput(employee.lastName ?? "");
    const department = useFormInput(departmentName);
    const requireSessionToken = useSessionToken();

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();

        const error = employeeService.validateFirstName(firstName.value);
        firstName.setError(error);
        if (error || employee.id === undefined) {
            return;
        }

        try {
            const sessionToken = await requireSessionToken();
            await employeeService.updateEmployee(
                employee.id,
                department.value,
                { firstName: firstName.value.trim(), lastName: lastName.value.trim() || undefined },
                sessionToken
            );
            onSaved();
        } catch (error) {
            firstName.setError(error instanceof Error ? error.message : "Failed to update employee");
        }
    }

    return (
        <form className="edit-form" onSubmit={handleSubmit}>
            <label className="form-field">
                First name
                <input value={firstName.value} onChange={firstName.onChange} />
            </label>
            <label className="form-field">
                Last name
                <input value={lastName.value} onChange={lastName.onChange} />
            </label>
            <label className="form-field">
                Department
                <select value={department.value} onChange={department.onChange}>
                    {departmentNames.map((name) => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                </select>
            </label>
            {firstName.error && <p className="form-error">{firstName.error}</p>}

            <div className="edit-form_buttons">
                <button type="submit">Save</button>
                <button type="button" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
}

export default EmployeeEditForm;
