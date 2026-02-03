import { useState } from "react";
import { Check, X, Plus, Filter, Calendar, FileText, Settings, Trash2 } from "lucide-react";

// Mock Data
const MOCK_REQUESTS = [
    { id: 101, employee: "Alice Freeman", type: "Sick Leave", from: "2023-11-10", to: "2023-11-12", days: 3, reason: "Viral Fever", status: "Pending", avatar: "https://ui-avatars.com/api/?name=Alice+Freeman&background=random" },
    { id: 102, employee: "Bob Smith", type: "Casual Leave", from: "2023-11-15", to: "2023-11-16", days: 2, reason: "Personal work", status: "Pending", avatar: "https://ui-avatars.com/api/?name=Bob+Smith&background=random" },
    { id: 103, employee: "Charlie Davis", type: "Privilege Leave", from: "2023-12-01", to: "2023-12-10", days: 10, reason: "Winter Vacation", status: "Approved", avatar: "https://ui-avatars.com/api/?name=Charlie+Davis&background=random" },
];

const MOCK_TYPES = [
    { id: 1, name: "Sick Leave", code: "SL", days: 10, carryForward: true, color: "text-red-600 bg-red-100" },
    { id: 2, name: "Casual Leave", code: "CL", days: 12, carryForward: false, color: "text-blue-600 bg-blue-100" },
    { id: 3, name: "Privilege Leave", code: "PL", days: 15, carryForward: true, color: "text-purple-600 bg-purple-100" },
];

export default function Leaves() {
    const [activeTab, setActiveTab] = useState('requests');
    const [requests, setRequests] = useState(MOCK_REQUESTS);
    const [leaveTypes, setLeaveTypes] = useState(MOCK_TYPES);

    // Leave Type Form State
    const [newType, setNewType] = useState({ name: "", code: "", days: 0 });
    const [showTypeForm, setShowTypeForm] = useState(false);

    const handleAction = (id, action) => {
        setRequests(requests.map(req =>
            req.id === id ? { ...req, status: action === 'approve' ? 'Approved' : 'Rejected' } : req
        ));
    };

    const addLeaveType = () => {
        if (!newType.name) return;
        const type = {
            id: Date.now(),
            ...newType,
            color: "text-gray-600 bg-gray-100", // Default color
            carryForward: false
        };
        setLeaveTypes([...leaveTypes, type]);
        setNewType({ name: "", code: "", days: 0 });
        setShowTypeForm(false);
    };

    const deleteLeaveType = (id) => {
        setLeaveTypes(leaveTypes.filter(t => t.id !== id));
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Leave Management</h1>
                    <p className="text-muted-foreground">Manage employee leave requests and configure leave policies.</p>
                </div>

                <div className="flex bg-muted p-1 rounded-lg self-start sm:self-auto">
                    <button onClick={() => setActiveTab('requests')} className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'requests' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>
                        <FileText size={16} /> Requests
                    </button>
                    <button onClick={() => setActiveTab('types')} className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'types' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>
                        <Settings size={16} /> Leave Types
                    </button>
                </div>
            </div>

            <div className="flex-1 min-h-0 space-y-6">
                {/* REQUESTS TAB */}
                {activeTab === 'requests' && (
                    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                        <div className="p-4 border-b border-border flex items-center justify-between">
                            <h3 className="font-semibold">Pending Approvals</h3>
                            <button className="text-sm text-primary flex items-center gap-1 hover:underline"><Filter size={14} /> Filter</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-muted/50 border-b border-border">
                                    <tr>
                                        <th className="px-6 py-4 font-medium text-muted-foreground">Employee</th>
                                        <th className="px-6 py-4 font-medium text-muted-foreground">Leave Type</th>
                                        <th className="px-6 py-4 font-medium text-muted-foreground">Duration</th>
                                        <th className="px-6 py-4 font-medium text-muted-foreground">Reason</th>
                                        <th className="px-6 py-4 font-medium text-muted-foreground">Status</th>
                                        <th className="px-6 py-4 font-medium text-muted-foreground text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {requests.map((req) => (
                                        <tr key={req.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img src={req.avatar} alt="" className="w-8 h-8 rounded-full" />
                                                    <span className="font-medium">{req.employee}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4"><span className="px-2 py-1 rounded bg-secondary text-xs font-medium">{req.type}</span></td>
                                            <td className="px-6 py-4 text-muted-foreground">
                                                <div className="flex flex-col">
                                                    <span>{req.days} Days</span>
                                                    <span className="text-xs">{req.from} - {req.to}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-muted-foreground max-w-xs truncate">{req.reason}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium 
                                    ${req.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                                        req.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                {req.status === 'Pending' ? (
                                                    <div className="flex justify-end gap-2">
                                                        <button onClick={() => handleAction(req.id, 'approve')} className="p-1.5 rounded bg-green-50 hover:bg-green-100 text-green-600 border border-green-200" title="Approve"><Check size={16} /></button>
                                                        <button onClick={() => handleAction(req.id, 'reject')} className="p-1.5 rounded bg-red-50 hover:bg-red-100 text-red-600 border border-red-200" title="Reject"><X size={16} /></button>
                                                    </div>
                                                ) : (
                                                    <span className="text-muted-foreground text-xs italic">Completed</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* LEAVE TYPES TAB */}
                {activeTab === 'types' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Add New Card */}
                        <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-muted/30 transition-colors cursor-pointer group" onClick={() => setShowTypeForm(true)}>
                            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"><Plus size={24} /></div>
                            <h3 className="font-semibold">Create New Type</h3>
                            <p className="text-sm text-muted-foreground">Add a new leave category</p>
                        </div>

                        {showTypeForm && (
                            <div className="col-span-1 md:col-span-2 lg:col-span-1 bg-card border border-border rounded-xl p-6 shadow-sm ring-2 ring-primary">
                                <h3 className="font-semibold mb-4">New Leave Type</h3>
                                <div className="space-y-3">
                                    <input type="text" placeholder="Leave Name (e.g. Work From Home)" className="w-full px-3 py-2 rounded bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none" value={newType.name} onChange={(e) => setNewType({ ...newType, name: e.target.value })} />
                                    <div className="flex gap-3">
                                        <input type="text" placeholder="Code (WFH)" className="w-1/3 px-3 py-2 rounded bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none" value={newType.code} onChange={(e) => setNewType({ ...newType, code: e.target.value })} />
                                        <input type="number" placeholder="Days/Year" className="w-2/3 px-3 py-2 rounded bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none" value={newType.days} onChange={(e) => setNewType({ ...newType, days: parseInt(e.target.value) })} />
                                    </div>
                                    <div className="flex gap-2 pt-2">
                                        <button onClick={addLeaveType} className="flex-1 bg-primary text-primary-foreground py-2 rounded font-medium hover:bg-primary/90">Create</button>
                                        <button onClick={() => setShowTypeForm(false)} className="px-4 py-2 bg-secondary text-foreground rounded font-medium hover:bg-secondary/80">Cancel</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Existing Types */}
                        {leaveTypes.map(type => (
                            <div key={type.id} className="bg-card border border-border rounded-xl p-6 shadow-sm relative group">
                                <button onClick={() => deleteLeaveType(type.id)} className="absolute top-4 right-4 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={16} /></button>
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg ${type.color}`}>
                                        {type.code}
                                    </div>
                                    <span className="text-xs font-medium px-2 py-1 bg-secondary rounded text-muted-foreground">Annual Policy</span>
                                </div>
                                <h3 className="font-bold text-lg">{type.name}</h3>
                                <div className="mt-4 flex items-center gap-4 text-sm">
                                    <div className="flex flex-col">
                                        <span className="text-muted-foreground text-xs uppercase font-semibold">Allowance</span>
                                        <span className="font-medium">{type.days} Days / Year</span>
                                    </div>
                                    <div className="w-px h-8 bg-border"></div>
                                    <div className="flex flex-col">
                                        <span className="text-muted-foreground text-xs uppercase font-semibold">Carry Fwd</span>
                                        <span className="font-medium">{type.carryForward ? "Yes" : "No"}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
