import { useState } from "react";
import { Plus, MapPin, Clock, Users, MoreHorizontal, Search } from "lucide-react";

const INITIAL_JOBS = [
    { id: 1, title: "Senior Frontend Developer", department: "Engineering", type: "Full-Time", location: "Remote", applicants: 12, status: "Active", posted: "2 days ago" },
    { id: 2, title: "Product Designer", department: "Design", type: "Full-Time", location: "New York, NY", applicants: 8, status: "Active", posted: "5 days ago" },
    { id: 3, title: "Marketing Manager", department: "Marketing", type: "Contract", location: "London, UK", applicants: 24, status: "Active", posted: "1 week ago" },
    { id: 4, title: "HR Intern", department: "Human Resources", type: "Internship", location: "San Francisco, CA", applicants: 45, status: "Closed", posted: "2 weeks ago" },
];

export default function JobBoard() {
    const [jobs, setJobs] = useState(INITIAL_JOBS);
    const [filter, setFilter] = useState("All");

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Search jobs..."
                        className="w-full pl-10 pr-4 py-2 rounded-lg bg-card border border-border focus:ring-1 focus:ring-primary outline-none"
                    />
                </div>
                <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors shadow-sm font-medium">
                    <Plus size={18} /> Post New Job
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map(job => (
                    <div key={job.id} className="group bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-secondary rounded-lg">
                                <div className="w-8 h-8 flex items-center justify-center font-bold text-primary text-lg">
                                    {job.title.charAt(0)}
                                </div>
                            </div>
                            <button className="text-muted-foreground hover:text-foreground">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>

                        <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{job.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4">{job.department}</p>

                        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mb-6">
                            <span className="flex items-center gap-1 bg-secondary/50 px-2 py-1 rounded"><MapPin size={12} /> {job.location}</span>
                            <span className="flex items-center gap-1 bg-secondary/50 px-2 py-1 rounded"><Clock size={12} /> {job.type}</span>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-border">
                            <div className="flex items-center gap-2 text-sm font-medium">
                                <Users size={16} className="text-blue-500" />
                                <span>{job.applicants} Applicants</span>
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${job.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                {job.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
