import { useAuth } from "../context/AuthContext";
import AdminDashboard from "../components/dashboard/AdminDashboard";
import HRDashboard from "../components/dashboard/HRDashboard";
import EmployeeDashboard from "../components/dashboard/EmployeeDashboard";

export default function Dashboard() {
    const { role, user } = useAuth();

    const renderDashboard = () => {
        switch (role) {
            case 'ADMIN': return <AdminDashboard />;
            case 'HR': return <HRDashboard />;
            case 'EMPLOYEE': return <EmployeeDashboard />;
            default: return <EmployeeDashboard />;
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                    Welcome back, {user.name}! <span className="opacity-70 text-sm">({role})</span>
                </p>
            </div>

            {renderDashboard()}
        </div>
    );
}
