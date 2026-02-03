import { useAttendance } from "../hooks/useAttendance";
import AttendanceControls from "../components/attendance/AttendanceControls";
import DailyLog from "../components/attendance/DailyLog";
import AttendanceCalendar from "../components/attendance/AttendanceCalendar";
import { ATTENDANCE_HISTORY } from "../utils/attendanceData";

export default function Attendance() {
    const {
        status,
        elapsedTime,
        formatTime,
        checkIn,
        startBreak,
        endBreak,
        checkOut,
        logs
    } = useAttendance();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
                <p className="text-muted-foreground mt-1">Track your daily work hours and history.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Controls Section - Takes up full width on mobile, 2 cols on large */}
                <div className="lg:col-span-2 space-y-6">
                    <AttendanceControls
                        status={status}
                        elapsedTime={elapsedTime}
                        formatTime={formatTime}
                        onCheckIn={checkIn}
                        onStartBreak={startBreak}
                        onEndBreak={endBreak}
                        onCheckOut={checkOut}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[400px]">
                        <DailyLog logs={logs} />
                        <AttendanceCalendar history={ATTENDANCE_HISTORY} />
                    </div>
                </div>

                {/* Right Info Panel (can be used for Leave Balance or Policies) */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
                        <h3 className="font-semibold text-lg opacity-90">Shift Details</h3>
                        <div className="mt-4 space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="opacity-70">Shift Start</span>
                                <span className="font-mono">09:00 AM</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="opacity-70">Shift End</span>
                                <span className="font-mono">06:00 PM</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="opacity-70">Duration</span>
                                <span className="font-mono">9 Hrs</span>
                            </div>
                            <div className="h-px bg-white/20 my-2"></div>
                            <div className="flex justify-between font-semibold">
                                <span className="opacity-90">Late Threshold</span>
                                <span className="font-mono">09:15 AM</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="font-semibold text-lg mb-4">Leave Balance</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-muted-foreground">Casual Leave</span>
                                    <span className="font-medium">4 / 12</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-1/3"></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-muted-foreground">Sick Leave</span>
                                    <span className="font-medium">2 / 10</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-red-500 w-1/5"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
