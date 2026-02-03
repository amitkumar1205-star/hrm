import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../utils/cn";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function AttendanceCalendar({ history }) {
    // Mocking October 2023 for visuals
    const daysInMonth = 31;
    const startDay = 0; // Sunday

    const getStatusColor = (date) => {
        const record = history.find(h => h.date === `2023-10-${date.toString().padStart(2, '0')}`);
        if (!record) return null;
        if (record.status === 'Absent') return 'bg-red-500';
        if (record.status === 'Half Day') return 'bg-yellow-500';
        if (record.isLate) return 'bg-orange-500';
        return 'bg-green-500';
    };

    return (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden h-full flex flex-col">
            <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-lg">October 2023</h3>
                <div className="flex gap-1">
                    <button className="p-1 rounded hover:bg-muted text-muted-foreground"><ChevronLeft size={20} /></button>
                    <button className="p-1 rounded hover:bg-muted text-muted-foreground"><ChevronRight size={20} /></button>
                </div>
            </div>

            <div className="p-4 flex-1">
                <div className="grid grid-cols-7 text-center mb-2">
                    {DAYS.map(day => (
                        <div key={day} className="text-xs font-medium text-muted-foreground py-1">{day}</div>
                    ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: startDay }).map((_, i) => (
                        <div key={`empty-${i}`} className="aspect-square"></div>
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                        const date = i + 1;
                        const color = getStatusColor(date);
                        const isToday = date === 6; // Mock today

                        return (
                            <div
                                key={date}
                                className={cn(
                                    "aspect-square rounded-lg flex items-center justify-center text-sm relative group cursor-pointer hover:bg-muted transition-colors",
                                    isToday && "ring-2 ring-primary ring-offset-2 ring-offset-card font-bold"
                                )}
                            >
                                {date}
                                {color && (
                                    <span className={cn("absolute bottom-1.5 w-1.5 h-1.5 rounded-full", color)}></span>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted-foreground justify-center">
                    <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Present</div>
                    <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500"></span> Late</div>
                    <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Half Day</div>
                    <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Absent</div>
                </div>
            </div>
        </div>
    );
}
