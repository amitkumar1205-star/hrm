import { Download, Printer } from "lucide-react";
import { calculateSalary, MOCK_SALARY_TEMPLATE } from "../../utils/salaryCalculator";

export default function Payslip({ employee, month, year }) {
    // Mock Attendance Stats for Calculation
    const attendanceStats = {
        absentDays: employee.id === 3 ? 5 : 0,
        lateDays: employee.id === 2 ? 2 : 0,
        overtimeHours: employee.id === 1 ? 10 : 0,
    };

    const salaryDetails = calculateSalary(50000, MOCK_SALARY_TEMPLATE.allowances, MOCK_SALARY_TEMPLATE.deductions, attendanceStats);

    return (
        <div className="bg-white text-black p-8 rounded-xl shadow-lg border border-gray-200 max-w-4xl mx-auto" id="payslip-print">
            {/* Header */}
            <div className="flex justify-between items-start border-b-2 border-gray-800 pb-6 mb-6">
                <div>
                    <h1 className="text-3xl font-bold uppercase tracking-wider text-indigo-900">Payslip</h1>
                    <p className="text-sm font-medium text-gray-500 mt-1">{month} {year}</p>
                </div>
                <div className="text-right">
                    <h2 className="text-xl font-bold text-gray-900">HRFlow Inc.</h2>
                    <p className="text-xs text-gray-500">123 Tech Park, Silicon Valley</p>
                    <p className="text-xs text-gray-500">contact@hrflow.com</p>
                </div>
            </div>

            {/* Employee Details */}
            <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                    <p className="text-xs uppercase text-gray-500 font-semibold mb-1">Employee Name</p>
                    <p className="font-bold text-lg">{employee.name}</p>
                    <p className="text-sm text-gray-600">{employee.role}</p>
                </div>
                <div>
                    <p className="text-xs uppercase text-gray-500 font-semibold mb-1">Employee ID</p>
                    <p className="font-bold text-lg">EMP-{employee.id.toString().padStart(3, '0')}</p>
                    <p className="text-sm text-gray-600">{employee.department}</p>
                </div>
            </div>

            {/* Salary Table */}
            <div className="border border-gray-300 rounded-lg overflow-hidden mb-8">
                <div className="grid grid-cols-2 bg-gray-100 border-b border-gray-300">
                    <div className="p-3 font-bold border-r border-gray-300 text-center">Earnings</div>
                    <div className="p-3 font-bold text-center">Deductions</div>
                </div>
                <div className="grid grid-cols-2">
                    {/* Earnings Column */}
                    <div className="border-r border-gray-300 p-4 space-y-2">
                        <div className="flex justify-between">
                            <span>Basic Salary</span>
                            <span>${salaryDetails.baseSalary.toLocaleString()}</span>
                        </div>
                        {MOCK_SALARY_TEMPLATE.allowances.map(a => (
                            <div key={a.id} className="flex justify-between text-sm text-gray-600">
                                <span>{a.name}</span>
                                <span>${a.amount.toLocaleString()}</span>
                            </div>
                        ))}
                        {salaryDetails.overtimePay > 0 && (
                            <div className="flex justify-between text-sm text-green-600 font-medium">
                                <span>Overtime Pay</span>
                                <span>+ ${salaryDetails.overtimePay.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="border-t border-gray-200 mt-4 pt-2 flex justify-between font-bold text-gray-900">
                            <span>Gross Earnings</span>
                            <span>${(salaryDetails.grossSalary + salaryDetails.overtimePay).toLocaleString()}</span>
                        </div>
                    </div>

                    {/* Deductions Column */}
                    <div className="p-4 space-y-2">
                        {MOCK_SALARY_TEMPLATE.deductions.map(d => (
                            <div key={d.id} className="flex justify-between text-sm text-gray-600">
                                <span>{d.name}</span>
                                <span>${d.amount.toLocaleString()}</span>
                            </div>
                        ))}
                        {salaryDetails.absentDeduction > 0 && (
                            <div className="flex justify-between text-sm text-red-500">
                                <span>Leave Deduction</span>
                                <span>- ${salaryDetails.absentDeduction.toFixed(2)}</span>
                            </div>
                        )}
                        {salaryDetails.lateDeduction > 0 && (
                            <div className="flex justify-between text-sm text-orange-500">
                                <span>Late Penalty</span>
                                <span>- ${salaryDetails.lateDeduction.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="border-t border-gray-200 mt-4 pt-2 flex justify-between font-bold text-gray-900">
                            <span>Total Deductions</span>
                            <span>${salaryDetails.absentDeduction + salaryDetails.lateDeduction + salaryDetails.totalFixedDeductions}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Net Pay */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-6 flex justify-between items-center">
                <div>
                    <p className="text-xs uppercase font-bold text-indigo-500 mb-1">Net Payable Amount</p>
                    <p className="text-sm text-indigo-800 font-medium">Transferred to Account ending **1234</p>
                </div>
                <div className="text-3xl font-bold text-indigo-700">
                    ${salaryDetails.netSalary.toLocaleString()}
                </div>
            </div>

            {/* Actions (Hidden when printing/downloading usually, but keeping for demo) */}
            <div className="mt-8 flex justify-end gap-4 print:hidden">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors">
                    <Printer size={18} /> Print
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow transition-colors">
                    <Download size={18} /> Download PDF
                </button>
            </div>
        </div>
    );
}
