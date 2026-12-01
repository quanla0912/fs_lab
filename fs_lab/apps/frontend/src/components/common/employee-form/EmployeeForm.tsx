import type { EmployeeFormProps } from "../../../types/employee";
import useEmployeeForm from "../../../hooks/useEmployeeForm";

export function EmployeeForm({ departmentNames, onEmployeeAdded }: EmployeeFormProps) {
    // form state and submit logic (incl. sending the session token) live in the hook
    const { firstName, lastName, department, handleSubmit } = useEmployeeForm(departmentNames, onEmployeeAdded);

    return(
        <section className="employee-form">
            <h2>Add Employee Form</h2>
            <form onSubmit={handleSubmit}>
                <label className="form-field">
                    First name
                    <input value={firstName.value} onChange={firstName.onChange} />
                </label>
                {firstName.error && <p className="form-error">{firstName.error}</p>}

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

                <button type="submit">Add</button>
            </form>
        </section>
    )
}

export default EmployeeForm;
