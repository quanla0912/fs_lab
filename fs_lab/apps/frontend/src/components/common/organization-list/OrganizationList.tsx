import type { OrganizationListProps } from "../../../types/organization";
import RoleItem from "./RoleItem";

export function OrganizationList({ roles, onRoleChanged }: OrganizationListProps) {
    return (
        <main className="organization">
            <ul>
                {roles.map((member) => (
                    <RoleItem key={member.id} member={member} onRoleChanged={onRoleChanged} />
                ))}
            </ul>
        </main>
    );
}

export default OrganizationList;
