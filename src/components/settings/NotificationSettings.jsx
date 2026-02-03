import { useState } from "react";
import { Bell, Mail, MessageSquare, Calendar, AlertCircle } from "lucide-react";

const NOTIFICATION_GROUPS = [
    {
        id: "account",
        title: "Account Activity",
        description: "Security alerts and profile updates",
        items: [
            { id: "login_alert", label: "New device login alert", email: true, push: true },
            { id: "password_change", label: "Password change confirmation", email: true, push: false },
        ]
    },
    {
        id: "attendance",
        title: "Attendance & Leaves",
        description: "Updates on your work schedule and requests",
        items: [
            { id: "leave_status", label: "Leave request status update", email: true, push: true },
            { id: "late_warning", label: "Late login warning", email: false, push: true },
            { id: "shift_reminder", label: "Shift start reminder", email: false, push: true },
        ]
    },
    {
        id: "payroll",
        title: "Payroll & Finance",
        description: "Salary slips and tax documents",
        items: [
            { id: "payslip_ready", label: "Monthly payslip generated", email: true, push: true },
            { id: "tax_docs", label: "Tax document availability", email: true, push: false },
        ]
    }
];

export default function NotificationSettings() {
    const [preferences, setPreferences] = useState(NOTIFICATION_GROUPS);

    const toggleCheck = (groupId, itemId, type) => {
        setPreferences(prev => prev.map(group => {
            if (group.id !== groupId) return group;
            return {
                ...group,
                items: group.items.map(item => {
                    if (item.id !== itemId) return item;
                    return { ...item, [type]: !item[type] };
                })
            };
        }));
    };

    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h2 className="text-xl font-semibold">Notification Preferences</h2>
                <p className="text-sm text-muted-foreground">Manage how and when you receive updates.</p>
            </div>

            <div className="space-y-6">
                {preferences.map(group => (
                    <div key={group.id} className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
                        <div className="px-6 py-4 bg-secondary/30 border-b border-border">
                            <h3 className="font-semibold flex items-center gap-2">
                                {group.id === 'account' && <AlertCircle size={18} className="text-blue-500" />}
                                {group.id === 'attendance' && <Calendar size={18} className="text-green-500" />}
                                {group.id === 'payroll' && <Mail size={18} className="text-purple-500" />}
                                {group.title}
                            </h3>
                            <p className="text-xs text-muted-foreground">{group.description}</p>
                        </div>

                        <div className="divide-y divide-border">
                            <div className="px-6 py-2 bg-muted/10 flex justify-end gap-12 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                <span className="w-16 text-center">Email</span>
                                <span className="w-16 text-center">Push</span>
                            </div>

                            {group.items.map(item => (
                                <div key={item.id} className="px-6 py-4 flex items-center justify-between hover:bg-muted/20 transition-colors">
                                    <span className="text-sm font-medium">{item.label}</span>
                                    <div className="flex gap-12">
                                        <label className="w-16 flex justify-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={item.email}
                                                onChange={() => toggleCheck(group.id, item.id, 'email')}
                                                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                                            />
                                        </label>
                                        <label className="w-16 flex justify-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={item.push}
                                                onChange={() => toggleCheck(group.id, item.id, 'push')}
                                                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                                            />
                                        </label>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-end pt-4">
                <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors shadow-sm font-medium">
                    Save Preferences
                </button>
            </div>
        </div>
    );
}
