import { useState } from "react";
import SalaryStructure from "../components/payroll/SalaryStructure";
import Payslip from "../components/payroll/Payslip";
import EmployeeTable from "../components/employees/EmployeeTable"; // Reusing for selection
import { EMPLOYEES } from "../utils/mockData";
import Modal from "../components/common/Modal";

export default function Payroll() {
    const [activeTab, setActiveTab] = useState('structure'); // 'structure' | 'generate'
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Payroll Management</h1>
                    <p className="text-muted-foreground mt-1">Manage salary structures and generate monthly payslips.</p>
                </div>
                <div className="bg-muted p-1 rounded-lg flex text-sm font-medium">
                    <button
                        onClick={() => setActiveTab('structure')}
                        className={`px-4 py-2 rounded-md transition-all ${activeTab === 'structure' ? 'bg-card shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Salary Structure
                    </button>
                    <button
                        onClick={() => setActiveTab('generate')}
                        className={`px-4 py-2 rounded-md transition-all ${activeTab === 'generate' ? 'bg-card shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Generate Payslips
                    </button>
                </div>
            </div>

            {activeTab === 'structure' ? (
                <SalaryStructure />
            ) : (
                <div className="space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Select Employee to Generate Payslip</h3>
                        {/* Simple List for Demo to select employee */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {EMPLOYEES.map(emp => (
                                <div
                                    key={emp.id}
                                    onClick={() => setSelectedEmployee(emp)}
                                    className="p-4 border border-border rounded-lg hover:bg-muted cursor-pointer flex items-center gap-3 transition-colors"
                                >
                                    <img src={emp.avatar} alt={emp.name} className="w-10 h-10 rounded-full" />
                                    <div>
                                        <p className="font-medium">{emp.name}</p>
                                        <p className="text-xs text-muted-foreground">{emp.role}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Payslip Modal */}
            <Modal
                isOpen={!!selectedEmployee}
                onClose={() => setSelectedEmployee(null)}
                title="Payslip Preview"
            >
                {selectedEmployee && (
                    <Payslip employee={selectedEmployee} month="October" year="2023" />
                )}
            </Modal>
        </div>
    );
}
