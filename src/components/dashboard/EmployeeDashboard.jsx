import { Calendar, Wallet, FileCheck, Clock } from "lucide-react";
import StatsCard from "./StatsCard";
import RecentActivity from "./RecentActivity";
import AttendanceControls from "../attendance/AttendanceControls";
import { useAttendance } from "../../hooks/useAttendance";

export default function EmployeeDashboard() {
    const {
        status,
        elapsedTime,
        formatTime,
        checkIn,
        startBreak,
        endBreak,
        checkOut
    } = useAttendance();

    return (
        <div className="space-y-6">
            {/* Attendance Action Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <AttendanceControls
                        status={status}
                        elapsedTime={elapsedTime}
                        formatTime={formatTime}
                        onCheckIn={checkIn}
                        onStartBreak={startBreak}
                        onEndBreak={endBreak}
                        onCheckOut={checkOut}
                    />
                </div>
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between">
                    <div>
                        <h3 className="font-semibold text-lg opacity-90">Today's Shift</h3>
                        <p className="text-3xl font-bold mt-2">09:00 - 18:00</p>
                        <p className="text-sm opacity-80 mt-1">General Shift</p>
                    </div>
                    <div className="mt-4">
                        <div className="flex justify-between text-sm mb-1 opacity-90">
                            <span>Weekly Efficiency</span>
                            <span>92%</span>
                        </div>
                        <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-white w-[92%]"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard title="Attendance" value="22/24" icon={Clock} color="bg-blue-500/10 text-blue-500" />
                <StatsCard title="Leave Balance" value="8 Days" icon={Calendar} color="bg-green-500/10 text-green-500" />
                <StatsCard title="Next Salary" value="$4,500" icon={Wallet} color="bg-purple-500/10 text-purple-500" />
                <StatsCard title="Pending Tasks" value="3" icon={FileCheck} color="bg-orange-500/10 text-orange-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 rounded-2xl bg-card border border-border shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">My Schedule</h3>
                    {/* Placeholder for Calendar */}
                    <div className="h-64 flex items-center justify-center border-2 border-dashed border-border rounded-xl bg-muted/20">
                        <p className="text-muted-foreground">Calendar Integration Coming Soon</p>
                    </div>
                </div>
                <div>
                    <RecentActivity />
                </div>
            </div>
        </div>
    );
}
