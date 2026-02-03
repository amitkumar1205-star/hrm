import { useState } from "react";
import { Plus, ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const INITIAL_HOLIDAYS = [
    { id: 1, name: "New Year's Day", date: "2024-01-01", type: "Public" },
    { id: 2, name: "Republic Day", date: "2024-01-26", type: "National" },
    { id: 3, name: "Holi", date: "2024-03-25", type: "Public" },
    { id: 4, name: "Independence Day", date: "2024-08-15", type: "National" },
    { id: 5, name: "Gandhi Jayanti", date: "2024-10-02", type: "National" },
    { id: 6, name: "Diwali", date: "2024-11-01", type: "Public" },
    { id: 7, name: "Christmas", date: "2024-12-25", type: "Public" },
];

const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function Holidays() {
    const { role } = useAuth();
    const [holidays, setHolidays] = useState(INITIAL_HOLIDAYS);
    const [year, setYear] = useState(2024);
    const [showModal, setShowModal] = useState(false);
    const [newHoliday, setNewHoliday] = useState({ name: "", date: "", type: "Public" });

    const isHR = role === 'HR' || role === 'ADMIN';

    const addHoliday = () => {
        if (!newHoliday.name || !newHoliday.date) return;
        const holiday = { id: Date.now(), ...newHoliday };
        setHolidays([...holidays, holiday]);
        setNewHoliday({ name: "", date: "", type: "Public" });
        setShowModal(false);
    };

    const getHolidaysForDate = (dateStr) => holidays.find(h => h.date === dateStr);

    const renderMonth = (monthIndex) => {
        const firstDay = new Date(year, monthIndex, 1).getDay();
        const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
        const days = [];

        // Empty cells for days before the 1st
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="h-8"></div>);
        }

        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const holiday = getHolidaysForDate(dateStr);

            days.push(
                <div
                    key={day}
                    className={`
                    h-8 flex items-center justify-center text-xs rounded-full relative group cursor-default
                    ${holiday ? 'bg-green-100 text-green-700 font-bold hover:bg-green-200' : 'hover:bg-muted/50'}
                    ${new Date().toDateString() === new Date(dateStr).toDateString() ? 'ring-1 ring-primary' : ''}
                `}
                >
                    {day}
                    {/* Tooltip */}
                    {holiday && (
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-20">
                            <div className="bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-md border border-border whitespace-nowrap">
                                <p className="font-semibold">{holiday.name}</p>
                                <p className="text-[10px] opacity-75">{holiday.type}</p>
                            </div>
                            {/* Arrow */}
                            <div className="w-2 h-2 bg-popover border-r border-b border-border transform rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"></div>
                        </div>
                    )}
                </div>
            );
        }

        return (
            <div key={monthIndex} className="bg-card border border-border rounded-xl p-4 shadow-sm">
                <h3 className="font-semibold text-center mb-4 text-sm">{MONTHS[monthIndex]}</h3>
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {DAYS.map(d => <span key={d} className="text-[10px] text-muted-foreground font-medium">{d}</span>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {days}
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <h1 className="text-2xl font-bold tracking-tight">Holiday Calendar</h1>
                    <div className="flex items-center gap-2 bg-card border border-border rounded-lg p-1">
                        <button onClick={() => setYear(year - 1)} className="p-1 hover:bg-muted rounded"><ChevronLeft size={16} /></button>
                        <span className="font-bold w-12 text-center">{year}</span>
                        <button onClick={() => setYear(year + 1)} className="p-1 hover:bg-muted rounded"><ChevronRight size={16} /></button>
                    </div>
                </div>

                {isHR && (
                    <button
                        onClick={() => setShowModal(true)}
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors shadow-sm font-medium"
                    >
                        <Plus size={18} /> Add Holiday
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto min-h-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-6">
                    {MONTHS.map((_, index) => renderMonth(index))}
                </div>

                <div className="bg-green-50 border border-green-100 rounded-lg p-4 flex items-center gap-2 text-sm text-green-800 w-fit">
                    <div className="w-3 h-3 bg-green-200 rounded-full"></div>
                    <span>Green highlighted dates indicate company holidays. Hover over dates for details.</span>
                </div>
            </div>

            {/* Add Holiday Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-card w-full max-w-md rounded-xl border border-border shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-4 border-b border-border bg-muted/30">
                            <h3 className="font-bold text-lg">Add New Holiday</h3>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Holiday Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Founder's Day"
                                    className="w-full px-3 py-2 rounded-lg bg-secondary border border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    value={newHoliday.name}
                                    onChange={(e) => setNewHoliday({ ...newHoliday, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Date</label>
                                <input
                                    type="date"
                                    className="w-full px-3 py-2 rounded-lg bg-secondary border border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    value={newHoliday.date}
                                    onChange={(e) => setNewHoliday({ ...newHoliday, date: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Type</label>
                                <select
                                    className="w-full px-3 py-2 rounded-lg bg-secondary border border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    value={newHoliday.type}
                                    onChange={(e) => setNewHoliday({ ...newHoliday, type: e.target.value })}
                                >
                                    <option>Public</option>
                                    <option>National</option>
                                    <option>Optional</option>
                                </select>
                            </div>
                        </div>
                        <div className="p-4 border-t border-border flex justify-end gap-3 bg-muted/30">
                            <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg bg-card border border-input hover:bg-accent hover:text-accent-foreground transition-colors font-medium">Cancel</button>
                            <button onClick={addHoliday} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">Add Holiday</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
