import { Users, FileText, UserPlus, Clock } from "lucide-react";
import StatsCard from "./StatsCard";
import RecentActivity from "./RecentActivity";
import { AttendanceChart } from "./DashboardWidgets";

export default function HRDashboard() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard title="New Applications" value="45" icon={UserPlus} trend={8} color="bg-indigo-500/10 text-indigo-500" />
                <StatsCard title="Interviews Today" value="6" icon={Users} trend={0} color="bg-pink-500/10 text-pink-500" />
                <StatsCard title="Pending Approvals" value="12" icon={FileText} trend={2} color="bg-yellow-500/10 text-yellow-500" />
                <StatsCard title="Avg Attendance" value="95%" icon={Clock} trend={1} color="bg-teal-500/10 text-teal-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 rounded-2xl bg-card border border-border shadow-sm">
                    <h3 className="text-lg font-semibold mb-6">Recruitment Funnel</h3>
                    <AttendanceChart /> {/* Reusing for demo, ideally different chart */}
                </div>
                <div>
                    <RecentActivity />
                </div>
            </div>
        </div>
    );
}
