import { useState } from "react";
import { Calendar as CalendarIcon } from "lucide-react";

export default function LeaveForm({ onClose }) {
    const [leaveType, setLeaveType] = useState("Casual Leave");

    return (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            <div className="space-y-2">
                <label className="text-sm font-medium">Leave Type</label>
                <select
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                >
                    <option>Casual Leave</option>
                    <option>Sick Leave</option>
                    <option>Privilege Leave</option>
                    <option>Unpaid Leave</option>
                </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Start Date</label>
                    <div className="relative">
                        <input type="date" className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">End Date</label>
                    <div className="relative">
                        <input type="date" className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Reason</label>
                <textarea
                    rows="3"
                    placeholder="Please describe the reason for your leave..."
                    className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                ></textarea>
            </div>

            <div className="pt-4 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted rounded-lg transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg shadow hover:bg-primary/90 transition-colors"
                >
                    Submit Request
                </button>
            </div>
        </form>
    );
}
