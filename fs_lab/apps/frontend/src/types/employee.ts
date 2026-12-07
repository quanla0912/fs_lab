export interface Employee {
  // database id: set by the backend, not sent when creating
  id?: number;
  firstName: string;
  lastName?: string | null;
}

export interface Department {
  name: string;
  employees: Employee[];
}

export interface EmployeeListProps {
  departments: Department[];
  // reloads the list after an admin edits or deletes an employee
  onEmployeeChanged: () => void;
}

export interface EmployeeItemProps {
  employee: Employee;
  departmentName: string;
  departmentNames: string[];
  onEmployeeChanged: () => void;
}

export interface EmployeeEditFormProps {
  employee: Employee;
  departmentName: string;
  departmentNames: string[];
  onSaved: () => void;
  onCancel: () => void;
}

export interface EmployeeFormProps {
  departmentNames: string[];
  onEmployeeAdded: (employee: Employee) => void;
}

