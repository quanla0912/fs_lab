import { useState } from "react";
import { Show } from "@clerk/react";
import type { RoleItemProps } from "../../../types/organization";
import getFullName from "../../../utils/getFullName";
import useSessionToken from "../../../hooks/useSessionToken";
import organizationService from "../../../services/organizationService";
import RoleEditForm from "./RoleEditForm";

export function RoleItem({ member, onRoleChanged }: RoleItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [error, setError] = useState("");
    const requireSessionToken = useSessionToken();

    async function handleDelete() {
        if (member.id === undefined) {
            return;
        }
        if (!window.confirm(`Delete ${member.role} (${getFullName(member)})?`)) {
            return;
        }

        try {
            const sessionToken = await requireSessionToken();
            await organizationService.deleteRole(member.id, sessionToken);
            onRoleChanged();
        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to delete role");
        }
    }

    if (isEditing) {
        return (
            <li className="is-editing">
                <RoleEditForm
                    member={member}
                    onSaved={() => {
                        setIsEditing(false);
                        onRoleChanged();
                    }}
                    onCancel={() => setIsEditing(false)}
                />
            </li>
        );
    }

    return (
        <li>
            <span className="organization_name">
                {getFullName(member)}
                {member.pronouns && ` (${member.pronouns})`}
            </span>
            <span className="organization_end">
                <span className="organization_role">{member.role}</span>

                {/* only org admins see these buttons; the backend checks the role again */}
                <Show when={{ role: "org:admin" }}>
                    <span className="admin-actions">
                        <button type="button" onClick={() => setIsEditing(true)}>Edit</button>
                        <button type="button" className="admin-actions_delete" onClick={handleDelete}>Delete</button>
                    </span>
                </Show>
            </span>
            {error && <p className="form-error">{error}</p>}
        </li>
    );
}

export default RoleItem;
