import { useState } from "react";
import { Edit, Trash2, Search, Filter, MoreVertical } from "lucide-react";
import { cn } from "../../utils/cn";

export default function EmployeeTable({ employees }) {
    const [term, setTerm] = useState("");

    const filtered = employees.filter(e =>
        e.name.toLowerCase().includes(term.toLowerCase()) ||
        e.email.toLowerCase().includes(term.toLowerCase())
    );

    return (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            {/* Table Header / Toolbar */}
            <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-4 justify-between items-center">
                <h2 className="text-lg font-semibold">All Employees</h2>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={term}
                            onChange={(e) => setTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg bg-secondary/50 border-transparent focus:bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                    </div>
                    <button className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
                        <Filter size={18} />
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-muted/50 border-b border-border">
                        <tr>
                            <th className="px-6 py-4 font-medium text-muted-foreground">Employee</th>
                            <th className="px-6 py-4 font-medium text-muted-foreground">Role</th>
                            <th className="px-6 py-4 font-medium text-muted-foreground">Status</th>
                            <th className="px-6 py-4 font-medium text-muted-foreground text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {filtered.map((employee) => (
                            <tr key={employee.id} className="group hover:bg-muted/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={employee.avatar} alt={employee.name} className="w-9 h-9 rounded-full object-cover" />
                                        <div>
                                            <p className="font-medium text-foreground">{employee.name}</p>
                                            <p className="text-xs text-muted-foreground">{employee.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-foreground">{employee.role}</p>
                                    <p className="text-xs text-muted-foreground">{employee.department}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "px-2.5 py-1 rounded-full text-xs font-medium",
                                        employee.status === 'Active' && "bg-green-500/10 text-green-600",
                                        employee.status === 'Inactive' && "bg-red-500/10 text-red-600",
                                        employee.status === 'On Leave' && "bg-yellow-500/10 text-yellow-600",
                                    )}>
                                        {employee.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 rounded-md hover:bg-primary/10 text-primary transition-colors">
                                            <Edit size={16} />
                                        </button>
                                        <button className="p-2 rounded-md hover:bg-destructive/10 text-destructive transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                        <button className="p-2 rounded-md hover:bg-muted text-muted-foreground transition-colors">
                                            <MoreVertical size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination (Static for now) */}
            <div className="p-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span>Showing {filtered.length} of {employees.length} results</span>
                <div className="flex gap-2">
                    <button className="px-3 py-1 rounded-md border border-border hover:bg-muted transition-colors">Previous</button>
                    <button className="px-3 py-1 rounded-md bg-primary text-primary-foreground">1</button>
                    <button className="px-3 py-1 rounded-md border border-border hover:bg-muted transition-colors">Next</button>
                </div>
            </div>
        </div>
    );
}
