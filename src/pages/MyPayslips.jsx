import { useState } from "react";
import { FileText, Download, Eye } from "lucide-react";
import Modal from "../components/common/Modal";
import Payslip from "../components/payroll/Payslip";
import { useAuth } from "../context/AuthContext";

// Mock history
const PAYSLIP_HISTORY = [
    { id: 101, month: "September", year: "2023", netSalary: 42000, status: "Paid" },
    { id: 102, month: "August", year: "2023", netSalary: 42000, status: "Paid" },
    { id: 103, month: "July", year: "2023", netSalary: 41500, status: "Paid" },
];

export default function MyPayslips() {
    const { user } = useAuth();
    const [selectedPayslip, setSelectedPayslip] = useState(null);

    // Mock employee object combining auth user + dummy role details for the payslip view
    const employeeData = {
        ...user,
        id: 1, // mapping to mock logic
        role: "Frontend Developer",
        department: "Engineering"
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Payslips</h1>
                <p className="text-muted-foreground mt-1">View and download your monthly salary slips.</p>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-muted/50 border-b border-border">
                        <tr>
                            <th className="px-6 py-4 font-medium text-muted-foreground">Month</th>
                            <th className="px-6 py-4 font-medium text-muted-foreground">Year</th>
                            <th className="px-6 py-4 font-medium text-muted-foreground">Net Pay</th>
                            <th className="px-6 py-4 font-medium text-muted-foreground">Status</th>
                            <th className="px-6 py-4 font-medium text-muted-foreground text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {PAYSLIP_HISTORY.map((slip) => (
                            <tr key={slip.id} className="hover:bg-muted/30 transition-colors">
                                <td className="px-6 py-4 font-medium">{slip.month}</td>
                                <td className="px-6 py-4 text-muted-foreground">{slip.year}</td>
                                <td className="px-6 py-4 font-medium">${slip.netSalary.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-600">
                                        {slip.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => setSelectedPayslip(slip)}
                                            className="p-2 rounded-md hover:bg-primary/10 text-primary transition-colors flex items-center gap-1"
                                        >
                                            <Eye size={16} /> <span className="hidden sm:inline">View</span>
                                        </button>
                                        <button className="p-2 rounded-md hover:bg-muted text-muted-foreground transition-colors">
                                            <Download size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={!!selectedPayslip}
                onClose={() => setSelectedPayslip(null)}
                title={`${selectedPayslip?.month} ${selectedPayslip?.year} Payslip`}
            >
                {selectedPayslip && (
                    <Payslip
                        employee={employeeData}
                        month={selectedPayslip.month}
                        year={selectedPayslip.year}
                    />
                )}
            </Modal>
        </div>
    );
}
