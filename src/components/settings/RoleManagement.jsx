import { useState } from "react";
import { Plus, Shield, Check, X, Trash2, Edit } from "lucide-react";

const INITIAL_ROLES = [
    {
        id: 1,
        name: "Admin",
        description: "Full system access",
        users: 2,
        permissions: { viewDashboard: true, manageEmployees: true, approveLeaves: true, viewPayroll: true, manageSettings: true }
    },
    {
        id: 2,
        name: "HR Manager",
        description: "Manage recruitment & employees",
        users: 3,
        permissions: { viewDashboard: true, manageEmployees: true, approveLeaves: true, viewPayroll: true, manageSettings: false }
    },
    {
        id: 3,
        name: "Employee",
        description: "Standard staff access",
        users: 45,
        permissions: { viewDashboard: true, manageEmployees: false, approveLeaves: false, viewPayroll: false, manageSettings: false }
    },
    {
        id: 4,
        name: "Team Lead",
        description: "Team supervision",
        users: 5,
        permissions: { viewDashboard: true, manageEmployees: false, approveLeaves: true, viewPayroll: false, manageSettings: false }
    }
];

const PERMISSIONS_LIST = [
    { key: "viewDashboard", label: "View Dashboard" },
    { key: "manageEmployees", label: "Manage Employees" },
    { key: "approveLeaves", label: "Approve Leaves" },
    { key: "viewPayroll", label: "View Payroll" },
    { key: "manageSettings", label: "Manage Settings" },
];

export default function RoleManagement() {
    const [roles, setRoles] = useState(INITIAL_ROLES);
    const [editingRole, setEditingRole] = useState(null); // null means list view, object means edit mode
    const [newRoleName, setNewRoleName] = useState("");

    const handleTogglePermission = (roleId, permKey) => {
        setRoles(roles.map(role => {
            if (role.id === roleId) {
                return {
                    ...role,
                    permissions: { ...role.permissions, [permKey]: !role.permissions[permKey] }
                };
            }
            return role;
        }));
    };

    const addNewRole = () => {
        const newRole = {
            id: Date.now(),
            name: newRoleName || "New Role",
            description: "Custom Role",
            users: 0,
            permissions: { viewDashboard: true, manageEmployees: false, approveLeaves: false, viewPayroll: false, manageSettings: false }
        };
        setRoles([...roles, newRole]);
        setNewRoleName("");
    };

    const deleteRole = (id) => {
        setRoles(roles.filter(r => r.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold">User Roles & Permissions</h2>
                    <p className="text-sm text-muted-foreground">Manage access levels for different employee types.</p>
                </div>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="New Role Name"
                        value={newRoleName}
                        onChange={(e) => setNewRoleName(e.target.value)}
                        className="px-3 py-2 rounded-lg bg-card border border-border text-sm focus:ring-1 focus:ring-primary outline-none"
                    />
                    <button
                        onClick={addNewRole}
                        disabled={!newRoleName.trim()}
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                        <Plus size={16} /> Add Role
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {roles.map(role => (
                    <div key={role.id} className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-border pb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-primary/10 text-primary rounded-lg">
                                    <Shield size={24} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-lg">{role.name}</h3>
                                        <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{role.users} Users</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{role.description}</p>
                                </div>
                            </div>
                            {role.id > 3 && ( // Only allow deleting custom roles for demo safety
                                <button onClick={() => deleteRole(role.id)} className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition-colors">
                                    <Trash2 size={18} />
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                            {PERMISSIONS_LIST.map(perm => {
                                const isEnabled = role.permissions[perm.key];
                                return (
                                    <div
                                        key={perm.key}
                                        onClick={() => handleTogglePermission(role.id, perm.key)}
                                        className={`
                        cursor-pointer border rounded-lg p-3 flex items-center gap-3 transition-colors
                        ${isEnabled
                                                ? 'bg-primary/5 border-primary/20'
                                                : 'bg-muted/30 border-transparent opacity-60 hover:opacity-100'}
                      `}
                                    >
                                        <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 ${isEnabled ? 'bg-primary text-white' : 'bg-muted-foreground/20'}`}>
                                            {isEnabled && <Check size={12} strokeWidth={4} />}
                                        </div>
                                        <span className={`text-sm font-medium ${isEnabled ? 'text-primary' : 'text-muted-foreground'}`}>{perm.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
