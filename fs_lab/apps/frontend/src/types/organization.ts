import type { Employee } from "./employee";

export interface Role extends Employee {
  role: string;
  pronouns?: string | null;
}

export interface OrganizationListProps {
  roles: Role[];
  // reloads the list after an admin edits or deletes a role
  onRoleChanged: () => void;
}

export interface RoleItemProps {
  member: Role;
  onRoleChanged: () => void;
}

export interface RoleEditFormProps {
  member: Role;
  onSaved: () => void;
  onCancel: () => void;
}

export interface OrganizationFormProps {
  onRoleAdded: (role: Role) => void;
}
