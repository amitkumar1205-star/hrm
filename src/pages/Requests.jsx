import { useState } from "react";
import { Plus, Clock, CheckCircle2, XCircle } from "lucide-react";
import Modal from "../components/common/Modal";
import LeaveForm from "../components/leaves/LeaveForm";
import { cn } from "../utils/cn";

// Mock Data
const LEAVE_REQUESTS = [
    { id: 1, type: "Sick Leave", from: "2023-10-10", to: "2023-10-12", days: 3, status: "Approved", reason: "Viral Fever" },
    { id: 2, type: "Casual Leave", from: "2023-09-15", to: "2023-09-15", days: 1, status: "Rejected", reason: "Personal work" },
    { id: 3, type: "Privilege Leave", from: "2023-11-20", to: "2023-11-25", days: 5, status: "Pending", reason: "Family Vacation" },
];

export default function Requests() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const getStatusColor = (status) => {
        switch (status) {
            case "Approved": return "bg-green-500/10 text-green-600";
            case "Rejected": return "bg-red-500/10 text-red-600";
            default: return "bg-yellow-500/10 text-yellow-600";
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case "Approved": return <CheckCircle2 size={16} />;
            case "Rejected": return <XCircle size={16} />;
            default: return <Clock size={16} />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Leave Requests</h1>
                    <p className="text-muted-foreground mt-1">Apply for leaves and track approval status.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg shadow hover:bg-primary/90 transition-all font-medium"
                >
                    <Plus size={18} />
                    Apply New Leave
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Summary Cards */}
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <p className="text-sm font-medium text-muted-foreground">Casual Leaves</p>
                    <div className="flex items-end justify-between mt-2">
                        <h3 className="text-2xl font-bold">4 / 12</h3>
                        <div className="h-2 w-20 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 w-1/3"></div>
                        </div>
                    </div>
                </div>
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <p className="text-sm font-medium text-muted-foreground">Sick Leaves</p>
                    <div className="flex items-end justify-between mt-2">
                        <h3 className="text-2xl font-bold">2 / 10</h3>
                        <div className="h-2 w-20 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-red-500 w-1/5"></div>
                        </div>
                    </div>
                </div>
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <p className="text-sm font-medium text-muted-foreground">Privilege Leaves</p>
                    <div className="flex items-end justify-between mt-2">
                        <h3 className="text-2xl font-bold">10 / 15</h3>
                        <div className="h-2 w-20 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-purple-500 w-2/3"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-border">
                    <h2 className="font-semibold">Recent Requests</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 border-b border-border">
                            <tr>
                                <th className="px-6 py-4 font-medium text-muted-foreground">Type</th>
                                <th className="px-6 py-4 font-medium text-muted-foreground">Dates</th>
                                <th className="px-6 py-4 font-medium text-muted-foreground">Duration</th>
                                <th className="px-6 py-4 font-medium text-muted-foreground">Reason</th>
                                <th className="px-6 py-4 font-medium text-muted-foreground">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {LEAVE_REQUESTS.map((request) => (
                                <tr key={request.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4 font-medium">{request.type}</td>
                                    <td className="px-6 py-4 text-muted-foreground">{request.from} - {request.to}</td>
                                    <td className="px-6 py-4">{request.days} Days</td>
                                    <td className="px-6 py-4 text-muted-foreground max-w-xs truncate" title={request.reason}>{request.reason}</td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                                            getStatusColor(request.status)
                                        )}>
                                            {getStatusIcon(request.status)}
                                            {request.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Apply For Leave"
            >
                <LeaveForm onClose={() => setIsModalOpen(false)} />
            </Modal>
        </div>
    );
}
