import { motion } from "framer-motion";
import { Play, Pause, Coffee, LogOut, Clock, AlertCircle } from "lucide-react";
import { ATTENDANCE_STATUS } from "../../hooks/useAttendance";
import { cn } from "../../utils/cn";

export default function AttendanceControls({
    status,
    elapsedTime,
    formatTime,
    onCheckIn,
    onStartBreak,
    onEndBreak,
    onCheckOut
}) {
    const isWorking = status === ATTENDANCE_STATUS.WORKING;
    const isIdle = status === ATTENDANCE_STATUS.IDLE;
    const onBreak = status === ATTENDANCE_STATUS.ON_BREAK;
    const isCompleted = status === ATTENDANCE_STATUS.COMPLETED;

    // Mock standard shift time (9 hours = 32400 seconds)
    const isOvertime = elapsedTime > 32400;

    return (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

            <div className="mb-6">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Current Session</p>
                <div className="relative inline-flex items-center justify-center mt-4">
                    {/* Animated Pulse Ring */}
                    {isWorking && (
                        <span className="absolute inline-flex h-full w-full rounded-full bg-primary/20 animate-ping opacity-75"></span>
                    )}
                    <div className="text-5xl font-mono font-bold tracking-tight z-10 text-foreground">
                        {formatTime(elapsedTime)}
                    </div>
                </div>
                {isOvertime && (
                    <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 flex items-center justify-center gap-1 text-xs font-semibold text-orange-500 bg-orange-500/10 px-2 py-1 rounded-full w-fit mx-auto"
                    >
                        <AlertCircle size={12} /> Overtime
                    </motion.div>
                )}
            </div>

            <div className="flex flex-wrap gap-4 justify-center w-full">
                {isIdle && (
                    <button
                        onClick={onCheckIn}
                        className="flex-1 min-w-[140px] flex flex-col items-center justify-center gap-2 bg-primary text-primary-foreground p-4 rounded-xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
                    >
                        <Play size={24} fill="currentColor" />
                        <span className="font-semibold">Check In</span>
                    </button>
                )}

                {isWorking && (
                    <>
                        <button
                            onClick={onStartBreak}
                            className="flex-1 min-w-[140px] flex flex-col items-center justify-center gap-2 bg-yellow-500 text-white p-4 rounded-xl hover:bg-yellow-600 transition-all hover:scale-105 shadow-lg shadow-yellow-500/20"
                        >
                            <Coffee size={24} />
                            <span className="font-semibold">Take Break</span>
                        </button>
                        <button
                            onClick={onCheckOut}
                            className="flex-1 min-w-[140px] flex flex-col items-center justify-center gap-2 bg-destructive text-destructive-foreground p-4 rounded-xl hover:bg-destructive/90 transition-all hover:scale-105 shadow-lg shadow-destructive/20"
                        >
                            <LogOut size={24} />
                            <span className="font-semibold">Check Out</span>
                        </button>
                    </>
                )}

                {onBreak && (
                    <button
                        onClick={onEndBreak}
                        className="flex-1 min-w-[140px] flex flex-col items-center justify-center gap-2 bg-green-500 text-white p-4 rounded-xl hover:bg-green-600 transition-all hover:scale-105 shadow-lg shadow-green-500/20"
                    >
                        <Play size={24} fill="currentColor" />
                        <span className="font-semibold">Resume Work</span>
                    </button>
                )}

                {isCompleted && (
                    <div className="flex-1 min-w-[140px] flex flex-col items-center justify-center gap-2 bg-muted text-muted-foreground p-4 rounded-xl border border-border">
                        <Clock size={24} />
                        <span className="font-semibold">Stats Completed</span>
                        <p className="text-xs">See you tomorrow!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
