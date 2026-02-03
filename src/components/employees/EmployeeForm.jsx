export default function EmployeeForm({ onClose }) {
    return (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <input type="text" className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="John" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <input type="text" className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Doe" />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <input type="email" className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="john.doe@company.com" />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Department</label>
                    <select className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                        <option>Engineering</option>
                        <option>Design</option>
                        <option>Marketing</option>
                        <option>HR</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Role</label>
                    <input type="text" className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="e.g. Senior Dev" />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                        <input type="radio" name="status" className="accent-primary" defaultChecked /> Active
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                        <input type="radio" name="status" className="accent-primary" /> Inactive
                    </label>
                </div>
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
                    Save Employee
                </button>
            </div>
        </form>
    );
}
