import { useEffect, useState } from "react";
import OrganizationList from "../common/organization-list/OrganizationList";
import OrganizationForm from "../common/organization-form/OrganizationForm";
import organizationService from "../../services/organizationService";
import type { Role } from "../../types/organization";
import { Show } from "@clerk/react";

export function OrganizationPage() {
    const [roles, setRoles] = useState<Role[]>([]);

    function loadRoles() {
        organizationService.getRoles().then(setRoles).catch(console.error);
    }

    useEffect(loadRoles, []);

    return (
        <>
            {/* everyone can see the list; only org admins see Edit/Delete */}
            <OrganizationList roles={roles} onRoleChanged={loadRoles} />
            <Show when="signed-in">
                <OrganizationForm onRoleAdded={loadRoles} />
            </Show>
        </>
    );
}

export default OrganizationPage;

