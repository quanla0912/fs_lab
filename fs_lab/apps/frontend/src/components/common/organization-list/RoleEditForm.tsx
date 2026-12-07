import type { FormEvent } from "react";
import type { RoleEditFormProps } from "../../../types/organization";
import useFormInput from "../../../hooks/useFormInput";
import useSessionToken from "../../../hooks/useSessionToken";
import organizationService from "../../../services/organizationService";

// inline form shown in place of a role when an admin clicks Edit
export function RoleEditForm({ member, onSaved, onCancel }: RoleEditFormProps) {
    // start with the role's current values
    const firstName = useFormInput(member.firstName);
    const lastName = useFormInput(member.lastName ?? "");
    const pronouns = useFormInput(member.pronouns ?? "");
    const role = useFormInput(member.role);
    const requireSessionToken = useSessionToken();

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();

        const firstNameError = organizationService.validateFirstName(firstName.value);
        const roleError = organizationService.validateRole(role.value);
        firstName.setError(firstNameError);
        role.setError(roleError);
        if (firstNameError || roleError || member.id === undefined) {
            return;
        }

        try {
            const sessionToken = await requireSessionToken();
            await organizationService.updateRole(
                member.id,
                {
                    role: role.value.trim(),
                    firstName: firstName.value.trim(),
                    lastName: lastName.value.trim() || undefined,
                    pronouns: pronouns.value.trim() || undefined,
                },
                sessionToken
            );
            onSaved();
        } catch (error) {
            role.setError(error instanceof Error ? error.message : "Failed to update role");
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
                Pronouns
                <input value={pronouns.value} onChange={pronouns.onChange} />
            </label>
            <label className="form-field">
                Role
                <input value={role.value} onChange={role.onChange} />
            </label>
            {firstName.error && <p className="form-error">{firstName.error}</p>}
            {role.error && <p className="form-error">{role.error}</p>}

            <div className="edit-form_buttons">
                <button type="submit">Save</button>
                <button type="button" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
}

export default RoleEditForm;
