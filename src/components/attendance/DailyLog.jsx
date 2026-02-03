import { motion } from "framer-motion";
import { CheckCircle2, Coffee, ArrowRight } from "lucide-react";

export default function DailyLog({ logs }) {
    const getIcon = (action) => {
        if (action.includes("Check")) return <CheckCircle2 size={16} className="text-primary" />;
        if (action.includes("Break")) return <Coffee size={16} className="text-yellow-500" />;
        return <ArrowRight size={16} className="text-muted-foreground" />;
    };

    return (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm h-full flex flex-col">
            <h3 className="text-lg font-semibold mb-4">Today's Timeline</h3>
            <div className="space-y-4 overflow-y-auto flex-1 pr-2 custom-scrollbar">
                {logs.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">No activity recorded yet.</p>
                ) : (
                    logs.map((log, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex gap-4 relative"
                        >
                            {/* Timeline Line */}
                            {index !== logs.length - 1 && (
                                <div className="absolute left-[19px] top-6 bottom-[-20px] w-0.5 bg-border/50"></div>
                            )}

                            <div className="w-10 h-10 rounded-full bg-muted/50 border border-border flex items-center justify-center shrink-0 z-10">
                                {getIcon(log.action)}
                            </div>
                            <div className="pt-2">
                                <p className="font-medium text-sm text-foreground">{log.action}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">{log.time}</p>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
}
