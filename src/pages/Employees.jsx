import { useState } from "react";
import { Plus } from "lucide-react";
import EmployeeTable from "../components/employees/EmployeeTable";
import EmployeeForm from "../components/employees/EmployeeForm";
import Modal from "../components/common/Modal";
import { EMPLOYEES } from "../utils/mockData";

export default function Employees() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Employees</h1>
                    <p className="text-muted-foreground mt-1">Manage your team members and their roles.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg shadow hover:bg-primary/90 transition-all font-medium"
                >
                    <Plus size={18} />
                    Add Employee
                </button>
            </div>

            <EmployeeTable employees={EMPLOYEES} />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add New Employee"
            >
                <EmployeeForm onClose={() => setIsModalOpen(false)} />
            </Modal>
        </div>
    );
}
