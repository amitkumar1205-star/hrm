export const calculateSalary = (baseSalary, allowances = [], deductions = [], attendanceStats = {}) => {
    // 1. Calculate Total Allowances
    const totalAllowances = allowances.reduce((acc, curr) => acc + curr.amount, 0);

    // 2. Calculate Total Deductions (Fixed)
    const totalFixedDeductions = deductions.reduce((acc, curr) => acc + curr.amount, 0);

    // 3. Attendance Based Calculations
    const daysInMonth = 30; // Standardize for now
    const perDaySalary = baseSalary / daysInMonth;
    const hourlyRate = perDaySalary / 9; // Assuming 9 hour shift

    const absentDeduction = (attendanceStats.absentDays || 0) * perDaySalary;
    const lateDeduction = (attendanceStats.lateDays || 0) * (perDaySalary * 0.25); // 25% penalty for late
    const overtimePay = (attendanceStats.overtimeHours || 0) * hourlyRate;

    // 4. Final Calculation
    const grossSalary = baseSalary + totalAllowances;
    const totalDeductions = totalFixedDeductions + absentDeduction + lateDeduction;
    const netSalary = grossSalary - totalDeductions + overtimePay;

    return {
        baseSalary,
        grossSalary,
        totalAllowances,
        totalFixedDeductions,
        absentDeduction,
        lateDeduction,
        overtimePay,
        netSalary: Math.max(0, Math.round(netSalary)) // No negative salary
    };
};

export const MOCK_SALARY_TEMPLATE = {
    allowances: [
        { id: 1, name: "HRA", amount: 5000 },
        { id: 2, name: "Transport", amount: 2000 },
        { id: 3, name: "Medical", amount: 1500 },
    ],
    deductions: [
        { id: 1, name: "Provident Fund", amount: 1800 },
        { id: 2, name: "Professional Tax", amount: 200 },
    ]
};
