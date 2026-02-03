import { useState, useEffect } from "react";

// Status constants
export const ATTENDANCE_STATUS = {
    IDLE: "IDLE",
    WORKING: "WORKING",
    ON_BREAK: "ON_BREAK",
    COMPLETED: "COMPLETED",
};

export function useAttendance() {
    const [status, setStatus] = useState(ATTENDANCE_STATUS.IDLE);
    const [elapsedTime, setElapsedTime] = useState(0); // in seconds
    const [logs, setLogs] = useState([]);
    const [startTime, setStartTime] = useState(null);

    // Timer logic
    useEffect(() => {
        let interval;
        if (status === ATTENDANCE_STATUS.WORKING) {
            interval = setInterval(() => {
                setElapsedTime((prev) => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [status]);

    const addLog = (action, time) => {
        setLogs((prev) => [{ action, time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), timestamp: time }, ...prev]);
    };

    const checkIn = () => {
        const now = new Date();
        setStartTime(now);
        setStatus(ATTENDANCE_STATUS.WORKING);
        addLog("Checked In", now);
    };

    const startBreak = () => {
        setStatus(ATTENDANCE_STATUS.ON_BREAK);
        addLog("Started Break", new Date());
    };

    const endBreak = () => {
        setStatus(ATTENDANCE_STATUS.WORKING);
        addLog("Ended Break", new Date());
    };

    const checkOut = () => {
        setStatus(ATTENDANCE_STATUS.COMPLETED);
        addLog("Checked Out", new Date());
    };

    // Format seconds to HH:MM:SS
    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return {
        status,
        elapsedTime,
        formatTime,
        checkIn,
        startBreak,
        endBreak,
        checkOut,
        logs,
        startTime
    };
}
