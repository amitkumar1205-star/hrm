import { Bell, Search, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

export default function Header() {
    const { user, role, switchRole } = useAuth();
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10 px-6 flex items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-96 hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                    type="text"
                    placeholder="Search employees, tasks, etc..."
                    className="w-full pl-10 pr-4 py-2 rounded-full bg-secondary/50 border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
                />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
                {/* Role Switcher (Dev Tool) */}
                <select
                    value={role}
                    onChange={(e) => switchRole(e.target.value)}
                    className="text-xs bg-muted px-2 py-1 rounded border border-border outline-none focus:border-primary"
                >
                    <option value="ADMIN">View as Admin</option>
                    <option value="HR">View as HR</option>
                    <option value="EMPLOYEE">View as Employee</option>
                </select>

                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                {/* Notifications */}
                <button className="relative p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card"></span>
                </button>

                {/* User Profile */}
                <div className="flex items-center gap-3 pl-4 border-l border-border">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">{role}</p>
                    </div>
                    <Link to="/profile" className="h-9 w-9 rounded-full bg-primary/10 overflow-hidden ring-2 ring-transparent hover:ring-primary transition-all cursor-pointer">
                        <img src={user.avatar} alt="User" className="h-full w-full object-cover" />
                    </Link>
                </div>
            </div>
        </header>
    );
}
