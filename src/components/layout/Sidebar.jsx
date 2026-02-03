import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard, Users, UserCheck, Banknote,
    Settings, Briefcase, FileText, ChevronLeft, ChevronRight, LogOut, Calendar
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { cn } from "../../utils/cn";
import { useState } from "react";

const MENU_ITEMS = {
    ADMIN: [
        { label: "Dashboard", icon: LayoutDashboard, path: "/" },
        { label: "Employees", icon: Users, path: "/employees" },
        { label: "Attendance", icon: UserCheck, path: "/attendance" },
        { label: "Payroll", icon: Banknote, path: "/payroll" },
        { label: "Holidays", icon: Calendar, path: "/holidays" }, // Added
        { label: "Settings", icon: Settings, path: "/settings" },
    ],
    HR: [
        { label: "Dashboard", icon: LayoutDashboard, path: "/" },
        { label: "Recruitment", icon: Briefcase, path: "/recruitment" },
        { label: "Employees", icon: Users, path: "/employees" },
        { label: "Leaves", icon: FileText, path: "/leaves" },
        { label: "Holidays", icon: Calendar, path: "/holidays" }, // Added
    ],
    EMPLOYEE: [
        { label: "Dashboard", icon: LayoutDashboard, path: "/" },
        { label: "My Attendance", icon: UserCheck, path: "/my-attendance" },
        { label: "My Payslips", icon: Banknote, path: "/my-payslips" },
        { label: "Requests", icon: FileText, path: "/requests" },
        { label: "Holidays", icon: Calendar, path: "/holidays" }, // Added
    ]
};

export default function Sidebar() {
    const { role, logout } = useAuth();
    const [isCollapsed, setIsCollapsed] = useState(false);
    const menus = MENU_ITEMS[role] || MENU_ITEMS.EMPLOYEE;

    return (
        <motion.aside
            initial={{ width: 240 }}
            animate={{ width: isCollapsed ? 80 : 240 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
            className="h-screen bg-card border-r border-border sticky top-0 flex flex-col z-20 shadow-sm"
        >
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-border">
                {!isCollapsed && (
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-xl font-bold bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent truncate"
                    >
                        HR<span className="text-foreground">Flow</span>
                    </motion.span>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-1.5 rounded-md hover:bg-muted text-muted-foreground transition-colors"
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 p-2 space-y-1 overflow-y-auto mt-4">
                {menus.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                            isActive
                                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        <item.icon size={22} className="shrink-0" />
                        <AnimatePresence mode="wait">
                            {!isCollapsed && (
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="font-medium whitespace-nowrap overflow-hidden"
                                >
                                    {item.label}
                                </motion.span>
                            )}
                        </AnimatePresence>

                        {/* Tooltip for collapsed state */}
                        {isCollapsed && (
                            <div className="absolute left-14 bg-popover text-popover-foreground px-2 py-1 rounded shadow-md text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none border border-border">
                                {item.label}
                            </div>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-border">
                <button
                    onClick={logout}
                    className={cn(
                        "flex items-center gap-3 w-full px-3 py-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors",
                        isCollapsed && "justify-center px-0"
                    )}
                >
                    <LogOut size={20} />
                    {!isCollapsed && <span className="font-medium">Logout</span>}
                </button>
            </div>
        </motion.aside>
    );
}
