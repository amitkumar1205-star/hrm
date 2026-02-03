import { useState } from "react";
import { Briefcase, Users, Layout } from "lucide-react";
import JobBoard from "../components/recruitment/JobBoard";
import KanbanBoard from "../components/recruitment/KanbanBoard";

const TABS = [
    { id: 'jobs', label: 'Job Openings', icon: Briefcase },
    { id: 'candidates', label: 'Candidate Pipeline', icon: Layout },
];

export default function Recruitment() {
    const [activeTab, setActiveTab] = useState('candidates');

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Recruitment</h1>
                    <p className="text-muted-foreground">Manage job postings and track candidate applications.</p>
                </div>

                <div className="flex bg-muted p-1 rounded-lg self-start sm:self-auto">
                    {TABS.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                    flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all
                    ${activeTab === tab.id
                                    ? 'bg-background text-foreground shadow-sm'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-background/50'}
                 `}
                        >
                            <tab.icon size={16} /> {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 min-h-0">
                {activeTab === 'jobs' && <JobBoard />}
                {activeTab === 'candidates' && <KanbanBoard />}
            </div>
        </div>
    );
}
