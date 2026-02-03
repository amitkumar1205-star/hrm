import { useState } from "react";
import { Settings as SettingsIcon, Shield, Lock, Bell, Building } from "lucide-react";
import RoleManagement from "../components/settings/RoleManagement";
import GeneralSettings from "../components/settings/GeneralSettings";
import SecuritySettings from "../components/settings/SecuritySettings";
import NotificationSettings from "../components/settings/NotificationSettings";

const TABS = [
    { id: 'general', label: 'General', icon: Building, description: "Company details & branding" },
    { id: 'roles', label: 'Roles & Permissions', icon: Shield, description: "Manage user access levels" },
    { id: 'security', label: 'Security', icon: Lock, description: "Password policies & 2FA" },
    { id: 'notifications', label: 'Notifications', icon: Bell, description: "Email & alert preferences" },
];

export default function Settings() {
    const [activeTab, setActiveTab] = useState('roles');

    return (
        <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-8rem)]">
            {/* Settings Sidebar */}
            <aside className="w-full lg:w-64 shrink-0 space-y-2 lg:border-r border-border pr-0 lg:pr-6">
                <h1 className="text-2xl font-bold tracking-tight mb-6 px-2">Settings</h1>
                <nav className="space-y-1">
                    {TABS.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                                ? "bg-primary text-primary-foreground shadow"
                                : "text-muted-foreground hover:bg-muted"
                                }`}
                        >
                            <tab.icon size={18} />
                            <div className="text-left">
                                <div className="leading-none">{tab.label}</div>
                            </div>
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Content Area */}
            <main className="flex-1 overflow-y-auto pr-2">
                {activeTab === 'roles' && <RoleManagement />}

                {activeTab === 'general' && <GeneralSettings />}

                {activeTab === 'security' && <SecuritySettings />}
                {activeTab === 'notifications' && <NotificationSettings />}
            </main>
        </div>
    );
}
