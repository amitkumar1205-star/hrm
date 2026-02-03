import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export default function StatsCard({ title, value, icon: Icon, trend, color }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-card border border-border shadow-sm flex items-center justify-between"
        >
            <div>
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <h3 className="text-2xl font-bold mt-1 text-foreground">{value}</h3>
                {trend && (
                    <p className={cn("text-xs font-medium mt-1 flex items-center gap-1",
                        trend > 0 ? "text-green-500" : "text-red-500"
                    )}>
                        {trend > 0 ? "+" : ""}{trend}% from last month
                    </p>
                )}
            </div>
            <div className={cn("p-4 rounded-xl", color || "bg-primary/10 text-primary")}>
                <Icon size={24} />
            </div>
        </motion.div>
    );
}
