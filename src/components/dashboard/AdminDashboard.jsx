import { Users, Banknote, UserCheck, Briefcase } from "lucide-react";
import StatsCard from "./StatsCard";
import { SalaryChart, AttendanceChart } from "./DashboardWidgets";

export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard title="Total Employees" value="1,234" icon={Users} trend={12} color="bg-blue-500/10 text-blue-500" />
                <StatsCard title="Total Payroll" value="$450K" icon={Banknote} trend={5} color="bg-green-500/10 text-green-500" />
                <StatsCard title="On Time %" value="92%" icon={UserCheck} trend={-2} color="bg-purple-500/10 text-purple-500" />
                <StatsCard title="Open Positions" value="18" icon={Briefcase} trend={0} color="bg-orange-500/10 text-orange-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                    <h3 className="text-lg font-semibold mb-6">Payroll Analytics</h3>
                    <SalaryChart />
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                    <h3 className="text-lg font-semibold mb-6">Employee Growth</h3>
                    <AttendanceChart />
                </div>
            </div>
        </div>
    );
}
