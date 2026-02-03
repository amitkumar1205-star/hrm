import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import { MOCK_SALARY_TEMPLATE } from "../../utils/salaryCalculator";

export default function SalaryStructure() {
    const [allowances, setAllowances] = useState(MOCK_SALARY_TEMPLATE.allowances);
    const [deductions, setDeductions] = useState(MOCK_SALARY_TEMPLATE.deductions);

    const addAllowance = () => {
        setAllowances([...allowances, { id: Date.now(), name: "New Allowance", amount: 0 }]);
    };

    const addDeduction = () => {
        setDeductions([...deductions, { id: Date.now(), name: "New Deduction", amount: 0 }]);
    };

    const removeAllowance = (id) => setAllowances(allowances.filter(a => a.id !== id));
    const removeDeduction = (id) => setDeductions(deductions.filter(d => d.id !== id));

    const updateItem = (list, setList, id, field, value) => {
        setList(list.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    return (
        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-semibold">Salary Template</h2>
                    <p className="text-sm text-muted-foreground">Define global allowances and deductions.</p>
                </div>
                <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                    <Save size={18} /> Save Template
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Allowances */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-medium text-green-600">Earnings / Allowances</h3>
                        <button onClick={addAllowance} className="text-xs flex items-center gap-1 text-primary hover:underline">
                            <Plus size={14} /> Add
                        </button>
                    </div>
                    <div className="space-y-3">
                        {allowances.map(item => (
                            <div key={item.id} className="flex gap-2 items-center">
                                <input
                                    type="text"
                                    value={item.name}
                                    onChange={(e) => updateItem(allowances, setAllowances, item.id, 'name', e.target.value)}
                                    className="flex-1 px-3 py-2 rounded-lg bg-secondary/50 border-transparent text-sm focus:bg-background focus:ring-1 focus:ring-primary outline-none"
                                />
                                <input
                                    type="number"
                                    value={item.amount}
                                    onChange={(e) => updateItem(allowances, setAllowances, item.id, 'amount', parseInt(e.target.value))}
                                    className="w-24 px-3 py-2 rounded-lg bg-secondary/50 border-transparent text-sm focus:bg-background focus:ring-1 focus:ring-primary outline-none"
                                />
                                <button onClick={() => removeAllowance(item.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Deductions */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-medium text-red-600">Deductions</h3>
                        <button onClick={addDeduction} className="text-xs flex items-center gap-1 text-primary hover:underline">
                            <Plus size={14} /> Add
                        </button>
                    </div>
                    <div className="space-y-3">
                        {deductions.map(item => (
                            <div key={item.id} className="flex gap-2 items-center">
                                <input
                                    type="text"
                                    value={item.name}
                                    onChange={(e) => updateItem(deductions, setDeductions, item.id, 'name', e.target.value)}
                                    className="flex-1 px-3 py-2 rounded-lg bg-secondary/50 border-transparent text-sm focus:bg-background focus:ring-1 focus:ring-primary outline-none"
                                />
                                <input
                                    type="number"
                                    value={item.amount}
                                    onChange={(e) => updateItem(deductions, setDeductions, item.id, 'amount', parseInt(e.target.value))}
                                    className="w-24 px-3 py-2 rounded-lg bg-secondary/50 border-transparent text-sm focus:bg-background focus:ring-1 focus:ring-primary outline-none"
                                />
                                <button onClick={() => removeDeduction(item.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
