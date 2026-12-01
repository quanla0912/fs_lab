import type { FormEvent } from "react";
import { useAuth } from "@clerk/react";
import useFormInput from "./useFormInput";
import employeeService from "../services/employeeService";
import type { Employee } from "../types/employee";

export function useEmployeeForm(
    departmentNames: string[],
    onEmployeeAdded: (employee: Employee) => void
) {
    // hooks must be called at the top level of the hook, not inside handleSubmit
    // getToken: gets the logged-in user's session token for the Authorization header
    const { getToken, isSignedIn } = useAuth();

    const firstName = useFormInput();
    const lastName = useFormInput();
    const department = useFormInput(departmentNames[0] ?? "");

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();

        const error = employeeService.validateFirstName(firstName.value);
        firstName.setError(error);
        if (error) {
            return;
        }

        const employee: Employee = {
            firstName: firstName.value.trim(),
            lastName: lastName.value.trim() || undefined,
        };

        try {
            // only logged-in users have a session token
            const sessionToken = isSignedIn ? await getToken() : null;
            if (!sessionToken) {
                throw new Error("Not Authorized");
            }

            // the token is sent to the backend so it knows who is adding the employee
            await employeeService.createEmployee(department.value, employee, sessionToken);
            onEmployeeAdded(employee);
        } catch (error) {
            firstName.setError(error instanceof Error ? error.message : "Failed to create employee");
        }
    }

    return {
        firstName,
        lastName,
        department,
        handleSubmit,
    };
}

export default useEmployeeForm;
