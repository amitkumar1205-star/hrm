import { useState } from "react";
import { Save, Upload, Building, Globe, Clock } from "lucide-react";

export default function GeneralSettings() {
    const [formData, setFormData] = useState({
        companyName: "HRFlow Technologies Inc.",
        email: "contact@hrflow.com",
        phone: "+1 (555) 000-0000",
        website: "https://hrflow.com",
        address: "1 Infinite Loop, Cupertino, CA 95014",
        currency: "USD ($)",
        timezone: "(GMT-08:00) Pacific Time (US & Canada)",
        dateFormat: "MM/DD/YYYY",
        workWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        // Logic to save settings would go here
        alert("Settings saved successfully!");
    };

    return (
        <div className="space-y-6 max-w-4xl">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold">General Settings</h2>
                    <p className="text-sm text-muted-foreground">Manage your company profile and global preferences.</p>
                </div>
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-lg hover:bg-primary/90 transition-colors shadow-sm"
                >
                    <Save size={18} /> Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Branding */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm text-center">
                        <h3 className="font-semibold text-sm mb-4">Company Logo</h3>
                        <div className="w-32 h-32 mx-auto rounded-full bg-muted/50 border-2 border-dashed border-border flex items-center justify-center mb-4 relative group cursor-pointer overflow-hidden">
                            <span className="text-2xl font-bold text-muted-foreground group-hover:opacity-0 transition-opacity">HR</span>
                            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                <Upload size={24} />
                                <span className="text-xs mt-1">Change</span>
                            </div>
                        </div>
                        <p className="text-xs text-muted-foreground">Recommended: 500x500px PNG</p>
                    </div>
                </div>

                {/* Right Column: Forms */}
                <div className="md:col-span-2 space-y-8">
                    {/* Section 1: Company Details */}
                    <div className="space-y-4">
                        <h3 className="flex items-center gap-2 font-semibold text-lg text-primary border-b border-border pb-2">
                            <Building size={20} /> Company Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2 space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Company Name</label>
                                <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-card border border-border focus:ring-1 focus:ring-primary outline-none" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Contact Email</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-card border border-border focus:ring-1 focus:ring-primary outline-none" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Phone Number</label>
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-card border border-border focus:ring-1 focus:ring-primary outline-none" />
                            </div>
                            <div className="md:col-span-2 space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Address</label>
                                <textarea name="address" rows="2" value={formData.address} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-card border border-border focus:ring-1 focus:ring-primary outline-none resize-none"></textarea>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Localization */}
                    <div className="space-y-4">
                        <h3 className="flex items-center gap-2 font-semibold text-lg text-primary border-b border-border pb-2">
                            <Globe size={20} /> Localization & Region
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Currency</label>
                                <select name="currency" value={formData.currency} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-card border border-border focus:ring-1 focus:ring-primary outline-none">
                                    <option>USD ($)</option>
                                    <option>EUR (€)</option>
                                    <option>INR (₹)</option>
                                    <option>GBP (£)</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Date Format</label>
                                <select name="dateFormat" value={formData.dateFormat} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-card border border-border focus:ring-1 focus:ring-primary outline-none">
                                    <option>MM/DD/YYYY</option>
                                    <option>DD/MM/YYYY</option>
                                    <option>YYYY-MM-DD</option>
                                </select>
                            </div>
                            <div className="md:col-span-2 space-y-1.5">
                                <label className="text-xs font-medium uppercase text-muted-foreground">Timezone</label>
                                <select name="timezone" value={formData.timezone} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-card border border-border focus:ring-1 focus:ring-primary outline-none">
                                    <option>(GMT-08:00) Pacific Time (US & Canada)</option>
                                    <option>(GMT+00:00) UTC</option>
                                    <option>(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
