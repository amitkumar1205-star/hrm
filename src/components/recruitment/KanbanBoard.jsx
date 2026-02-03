import { useState } from "react";
import { MoreHorizontal, MessageSquare, Phone, Calendar } from "lucide-react";

const INITIAL_COLUMNS = {
    applied: {
        title: "Applied", color: "bg-blue-500", items: [
            { id: 101, name: "Alice Freeman", role: "Frontend Dev", time: "2h ago" },
            { id: 102, name: "Bob Smith", role: "Product Designer", time: "5h ago" },
        ]
    },
    screening: {
        title: "Screening", color: "bg-purple-500", items: [
            { id: 103, name: "Charlie Davis", role: "Marketing Manager", time: "1d ago" },
        ]
    },
    interview: {
        title: "Interview", color: "bg-orange-500", items: [
            { id: 104, name: "Diana Prince", role: "Frontend Dev", time: "2d ago" },
            { id: 105, name: "Evan Wright", role: "HR Intern", time: "1d ago" },
        ]
    },
    offer: {
        title: "Offer", color: "bg-green-500", items: [
            { id: 106, name: "Fiona Gallagher", role: "Product Designer", time: "3d ago" },
        ]
    },
    hired: { title: "Hired", color: "bg-teal-500", items: [] },
};

export default function KanbanBoard() {
    const [columns, setColumns] = useState(INITIAL_COLUMNS);

    const moveCard = (sourceColId, targetColId, itemId) => {
        const sourceCol = columns[sourceColId];
        const targetCol = columns[targetColId];
        const item = sourceCol.items.find(i => i.id === itemId);

        setColumns({
            ...columns,
            [sourceColId]: { ...sourceCol, items: sourceCol.items.filter(i => i.id !== itemId) },
            [targetColId]: { ...targetCol, items: [...targetCol.items, item] }
        });
    };

    return (
        <div className="flex gap-6 overflow-x-auto pb-4 h-[calc(100vh-12rem)]">
            {Object.entries(columns).map(([colId, col]) => (
                <div key={colId} className="w-80 shrink-0 flex flex-col bg-secondary/30 rounded-xl border border-border h-full">
                    {/* Column Header */}
                    <div className="p-4 flex items-center justify-between border-b border-border/50 bg-secondary/20 rounded-t-xl">
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${col.color}`}></div>
                            <h3 className="font-semibold">{col.title}</h3>
                            <span className="text-xs bg-background px-2 py-0.5 rounded-full text-muted-foreground border border-border">{col.items.length}</span>
                        </div>
                        <button className="text-muted-foreground hover:text-foreground"><MoreHorizontal size={16} /></button>
                    </div>

                    {/* Cards Container */}
                    <div className="p-3 flex-1 overflow-y-auto space-y-3">
                        {col.items.map(item => (
                            <div key={item.id} className="bg-card p-4 rounded-lg border border-border shadow-sm cursor-grab hover:border-primary/50 group relative">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-semibold">{item.name}</h4>
                                    <button className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"><MoreHorizontal size={14} /></button>
                                </div>
                                <p className="text-sm text-muted-foreground mb-3">{item.role}</p>

                                <div className="flex items-center justify-between text-xs text-muted-foreground mt-3 pt-3 border-t border-dashed border-border">
                                    <span>{item.time}</span>
                                    <div className="flex gap-2">
                                        <button className="hover:text-primary"><MessageSquare size={14} /></button>
                                        <button className="hover:text-primary"><Phone size={14} /></button>
                                    </div>
                                </div>

                                {/* Simple Move Controls for Demo */}
                                <div className="absolute right-2 bottom-2 hidden group-hover:flex gap-1">
                                    {colId !== 'hired' && (
                                        <button
                                            onClick={() => {
                                                const nextCol = colId === 'applied' ? 'screening' : colId === 'screening' ? 'interview' : colId === 'interview' ? 'offer' : 'hired';
                                                moveCard(colId, nextCol, item.id);
                                            }}
                                            className="bg-primary text-primary-foreground text-[10px] px-2 py-1 rounded shadow-sm hover:scale-105 transition-transform"
                                        >
                                            Next &rarr;
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                        {col.items.length === 0 && (
                            <div className="text-center py-8 text-sm text-muted-foreground italic border-2 border-dashed border-border rounded-lg">
                                No candidates
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
