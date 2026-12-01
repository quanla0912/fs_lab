import type { FormEvent } from "react";
import { useAuth } from "@clerk/react";
import useFormInput from "./useFormInput";
import organizationService from "../services/organizationService";
import type { Role } from "../types/organization";

export function useOrganizationForm(onRoleAdded: (role: Role) => void) {
    // hooks must be called at the top level of the hook, not inside handleSubmit
    // getToken: gets the logged-in user's session token for the Authorization header
    const { getToken, isSignedIn } = useAuth();

    const firstName = useFormInput();
    const lastName = useFormInput();
    const role = useFormInput();

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();

        const firstNameError = organizationService.validateFirstName(firstName.value);
        const roleError = organizationService.validateRole(role.value);
        firstName.setError(firstNameError);
        role.setError(roleError);
        if (firstNameError || roleError) {
            return;
        }

        const newRole: Role = {
            role: role.value.trim(),
            firstName: firstName.value.trim(),
            lastName: lastName.value.trim() || undefined,
        };
        try {
            // only logged-in users have a session token
            const sessionToken = isSignedIn ? await getToken() : null;
            if (!sessionToken) {
                throw new Error("Not Authorized");
            }

            // the token is sent to the backend so it knows who is adding the role
            await organizationService.createRole(newRole, sessionToken);
            onRoleAdded(newRole);
        } catch (error) {
            role.setError(error instanceof Error ? error.message : "Failed to create role");
        }
    }

    return {
        firstName,
        lastName,
        role,
        handleSubmit
    }
}

export default useOrganizationForm;
