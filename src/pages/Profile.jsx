import { useState } from "react";
import { User, Mail, Phone, Calendar, MapPin, Camera, Save, X, Briefcase, GraduationCap, Banknote, Building2, TrendingUp, Users, Server, ShieldCheck, Activity } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const TABS = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'professional', label: 'Professional', icon: Briefcase },
    { id: 'financial', label: 'Financial', icon: Banknote },
    { id: 'education', label: 'Education', icon: GraduationCap },
];

export default function Profile() {
    const { user, role } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    const [isEditing, setIsEditing] = useState(false);

    const isAdmin = role === 'ADMIN';

    // Mock Data
    const [formData, setFormData] = useState({
        name: user?.name || "John Doe",
        email: user?.email || "admin@hrflow.com",
        phone: "+1 (555) 999-8888",
        address: "1 Infinite Loop, Cupertino, CA",
        designation: isAdmin ? 'CEO & Founder' : (user?.role || 'Senior Developer'),
        department: isAdmin ? 'Executive Board' : 'Engineering',
        manager: isAdmin ? 'Self' : 'Sarah Smith',
        joiningDate: '2020-01-01',
        bio: isAdmin
            ? "Visionary leader with a passion for transforming workforce management through technology. Dedicated to building a culture of innovation and excellence."
            : "Passionate about building scalable web applications and intuitive user interfaces.",
        salary: {
            basic: 45000,
            hra: 20000,
            transport: 5000,
            accountNo: "**** **** **** 1234",
            bankName: "Chase Bank"
        },
        education: [
            { degree: "M.B.A. Business Administration", university: "Harvard Business School", year: "2015-2017", grade: "Distinction" },
            { degree: "B.S. Computer Science", university: "MIT", year: "2010-2014", grade: "4.0 GPA" }
        ]
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.name]: e.value });
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            {/* Header Banner - Gold/Premium theme for Admin */}
            <div className={`
        relative h-48 rounded-xl overflow-hidden shadow-sm
        ${isAdmin
                    ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900'
                    : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600'}
      `}>
                {isAdmin && <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>}
                <div className="absolute inset-0 bg-black/10"></div>
            </div>

            <div className="relative px-6 pb-6 -mt-20">
                <div className="flex flex-col md:flex-row items-end gap-6">
                    <div className="relative group">
                        <div className={`
              w-32 h-32 rounded-full border-4 overflow-hidden shadow-md
              ${isAdmin ? 'border-slate-900 bg-slate-900 ring-2 ring-yellow-500' : 'border-card bg-card'}
            `}>
                            <img
                                src={user?.avatar || `https://ui-avatars.com/api/?name=${formData.name}&background=random`}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="flex-1 mb-2">
                        <h1 className="text-3xl font-bold flex items-center gap-2">
                            {formData.name}
                            {isAdmin && <ShieldCheck size={24} className="text-yellow-500" title="Verified Owner" />}
                        </h1>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <span className={`font-medium px-2 py-0.5 rounded text-xs ${isAdmin ? 'bg-yellow-500/10 text-yellow-600 border border-yellow-500/20' : 'bg-secondary text-foreground'}`}>
                                {formData.designation}
                            </span>
                            <span>•</span>
                            <span>{formData.address}</span>
                        </div>
                    </div>

                    <div className="mb-4">
                        {isEditing ? (
                            <div className="flex gap-2">
                                <button onClick={() => setIsEditing(false)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-foreground transition-colors"><X size={16} /> Cancel</button>
                                <button onClick={() => setIsEditing(false)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"><Save size={16} /> Save</button>
                            </div>
                        ) : (
                            <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border hover:bg-muted transition-colors shadow-sm font-medium">Edit Profile</button>
                        )}
                    </div>
                </div>
            </div>

            {/* ADMIN / OWNER VIEW */}
            {isAdmin ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left: About User */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                            <h3 className="font-semibold text-lg mb-4">Executive Bio</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed italic">"{formData.bio}"</p>
                            <div className="mt-6 space-y-4 pt-4 border-t border-border">
                                <InfoRow icon={Mail} value={formData.email} />
                                <InfoRow icon={Phone} value={formData.phone} />
                                <InfoRow icon={Calendar} value={`Founded: ${formData.joiningDate}`} />
                            </div>
                        </div>

                        <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10"><Server size={64} /></div>
                            <h3 className="font-semibold text-lg mb-4 relative z-10">System Status</h3>
                            <div className="space-y-3 relative z-10 text-sm">
                                <div className="flex justify-between items-center">
                                    <span className="opacity-70">Server Uptime</span>
                                    <span className="font-mono text-green-400">99.98%</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="opacity-70">Database</span>
                                    <span className="font-mono text-green-400">Healthy</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="opacity-70">Last Backup</span>
                                    <span className="font-mono">2 mins ago</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Company Stats */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <AdminStatCard label="Total Employees" value="50+" icon={Users} color="text-blue-500" />
                            <AdminStatCard label="Departments" value="6" icon={Building2} color="text-purple-500" />
                            <AdminStatCard label="Growth" value="+12%" icon={TrendingUp} color="text-green-500" />
                            <AdminStatCard label="System Load" value="Normal" icon={Activity} color="text-orange-500" />
                        </div>

                        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                            <h3 className="font-semibold text-lg mb-4">Company Overview</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <h4 className="font-medium text-sm text-muted-foreground mb-2">mission statement</h4>
                                    <p className="text-sm">To empower businesses with intelligent, people-first HR solutions that drive productivity and well-being.</p>

                                    <h4 className="font-medium text-sm text-muted-foreground mt-6 mb-2">Legal Entity</h4>
                                    <p className="text-sm font-medium">HRFlow Technologies Inc.</p>
                                    <p className="text-xs text-muted-foreground">Reg No: 555-0192-888</p>
                                </div>
                                <div>
                                    <h4 className="font-medium text-sm text-muted-foreground mb-4">Key Metrics (YTD)</h4>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Payroll Disbursed</span>
                                                <span className="font-bold">$1.2M</span>
                                            </div>
                                            <div className="h-2 bg-secondary rounded-full overflow-hidden"><div className="h-full bg-slate-800 w-[75%]"></div></div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Talent Retention</span>
                                                <span className="font-bold">94%</span>
                                            </div>
                                            <div className="h-2 bg-secondary rounded-full overflow-hidden"><div className="h-full bg-green-500 w-[94%]"></div></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* STANDARD EMPLOYEE / HR VIEW */
                <>
                    <div className="border-b border-border">
                        <nav className="flex gap-6" aria-label="Tabs">
                            {TABS.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-gray-300'}`}
                                >
                                    <tab.icon size={16} /> {tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                        <div className="md:col-span-1 space-y-6">
                            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                                <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
                                <div className="space-y-4">
                                    <InfoRow icon={Mail} value={formData.email} />
                                    <InfoRow icon={Phone} value={formData.phone} />
                                    <InfoRow icon={MapPin} value={formData.address} />
                                </div>
                            </div>
                            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                                <h3 className="font-semibold text-lg mb-4">About</h3>
                                <p className="text-sm text-muted-foreground">{formData.bio}</p>
                            </div>
                        </div>

                        <div className="md:col-span-2 space-y-6">
                            {activeTab === 'overview' && (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-3 gap-4">
                                        <StatBox label="Attendance" value="96%" color="text-green-600" />
                                        <StatBox label="Projects" value="12" color="text-blue-600" />
                                        <StatBox label="Year" value="2023" color="text-purple-600" />
                                    </div>
                                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                                        <h3 className="font-semibold text-lg mb-4">Work Experience</h3>
                                        <div className="space-y-6 border-l border-border ml-2 pl-6">
                                            <TimelineItem role={formData.designation} company="HRFlow Inc." period="Oct 2021 - Present" current />
                                            <TimelineItem role="Junior Developer" company="TechStart LLC" period="Jun 2019 - Sep 2021" />
                                        </div>
                                    </div>
                                </div>
                            )}
                            {activeTab === 'professional' && (
                                <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-6">
                                    <h3 className="font-semibold text-lg">Company Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InfoField label="Employee ID" value="EMP-042" />
                                        <InfoField label="Department" value={formData.department} />
                                        <InfoField label="Reporting Manager" value={formData.manager} />
                                        <InfoField label="Date of Joining" value={formData.joiningDate} />
                                        <InfoField label="Work Location" value="HQ - San Francisco" />
                                        <InfoField label="Employment Type" value="Full-Time Permanent" />
                                    </div>
                                </div>
                            )}
                            {activeTab === 'financial' && (
                                <div className="space-y-6">
                                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                                        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><Banknote size={20} className="text-green-600" /> Salary Structure</h3>
                                        <div className="space-y-3">
                                            <div className="flex justify-between p-3 bg-muted/30 rounded-lg"><span className="text-sm font-medium">Basic Salary</span><span className="font-bold">${formData.salary.basic.toLocaleString()}</span></div>
                                            <div className="flex justify-between p-3 bg-muted/30 rounded-lg"><span className="text-sm font-medium">HRA</span><span className="font-bold">${formData.salary.hra.toLocaleString()}</span></div>
                                            <div className="flex justify-between p-3 bg-muted/30 rounded-lg"><span className="text-sm font-medium">Transport Allowance</span><span className="font-bold">${formData.salary.transport.toLocaleString()}</span></div>
                                            <div className="h-px bg-border my-2"></div>
                                            <div className="flex justify-between p-3 bg-primary/5 rounded-lg border border-primary/10"><span className="font-bold">Gross Annual CTC</span><span className="font-bold text-primary">$84,000</span></div>
                                        </div>
                                    </div>
                                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                                        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><Building2 size={20} className="text-blue-600" /> Bank Details</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <InfoField label="Bank Name" value={formData.salary.bankName} />
                                            <InfoField label="Account Number" value={formData.salary.accountNo} />
                                            <InfoField label="IFSC / Swift Code" value="CHASUS33XXX" />
                                            <InfoField label="PAN / Tax ID" value="ABCDE1234F" />
                                        </div>
                                    </div>
                                </div>
                            )}
                            {activeTab === 'education' && (
                                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                                    <h3 className="font-semibold text-lg mb-6">Educational Qualifications</h3>
                                    <div className="space-y-8">
                                        {formData.education.map((edu, index) => (
                                            <div key={index} className="flex gap-4">
                                                <div className="mt-1"><div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center"><GraduationCap size={20} /></div></div>
                                                <div><h4 className="font-bold text-base">{edu.university}</h4><p className="text-gray-900 font-medium">{edu.degree}</p><p className="text-sm text-muted-foreground mt-1">{edu.year} • {edu.grade}</p></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

// Helpers
function InfoRow({ icon: Icon, value }) {
    return (
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Icon size={16} className="text-primary shrink-0" />
            <span className="truncate">{value}</span>
        </div>
    );
}

function AdminStatCard({ label, value, icon: Icon, color }) {
    return (
        <div className="bg-card border border-border p-4 rounded-xl flex items-center gap-4 hover:bg-muted/30 transition-colors">
            <div className={`p-3 rounded-lg bg-gray-100 ${color}`}><Icon size={24} /></div>
            <div><h4 className="text-2xl font-bold">{value}</h4><p className="text-xs text-muted-foreground uppercase font-medium">{label}</p></div>
        </div>
    );
}

function StatBox({ label, value, color }) {
    return (
        <div className="bg-card border border-border p-4 rounded-xl text-center"><h4 className={`text-2xl font-bold ${color}`}>{value}</h4><p className="text-xs text-muted-foreground uppercase font-medium mt-1">{label}</p></div>
    );
}

function TimelineItem({ role, company, period, current }) {
    return (
        <div className="relative">
            <span className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-card ${current ? 'bg-primary' : 'bg-muted'}`}></span>
            <h4 className="font-medium text-foreground">{role}</h4><p className="text-sm text-muted-foreground">{company}</p><p className="text-xs text-muted-foreground mt-1">{period}</p>
        </div>
    );
}

function InfoField({ label, value }) {
    return (<div><p className="text-xs font-medium text-muted-foreground uppercase mb-1">{label}</p><p className="font-medium text-foreground">{value}</p></div>);
}
