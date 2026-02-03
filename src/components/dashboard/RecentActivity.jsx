import { motion } from "framer-motion";

const activities = [
    { id: 1, user: "Neha Sharma", action: "applied for leave", time: "2 hours ago", avatar: "https://ui-avatars.com/api/?name=Neha+Sharma&background=random" },
    { id: 2, user: "Rahul Verma", action: "completed onboarding", time: "4 hours ago", avatar: "https://ui-avatars.com/api/?name=Rahul+Verma&background=random" },
    { id: 3, user: "Priya Singh", action: "updated profile", time: "5 hours ago", avatar: "https://ui-avatars.com/api/?name=Priya+Singh&background=random" },
    { id: 4, user: "System", action: "generated payroll report", time: "1 day ago", avatar: "https://ui-avatars.com/api/?name=System&background=random" },
];


export default function RecentActivity() {
    return (
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-4">
                {activities.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
                    >
                        <img src={item.avatar} alt={item.user} className="w-10 h-10 rounded-full" />
                        <div>
                            <p className="text-sm font-medium">
                                <span className="text-foreground">{item.user}</span> <span className="text-muted-foreground">{item.action}</span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
