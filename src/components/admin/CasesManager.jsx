import { useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaGavel } from "react-icons/fa";
import { Card, Modal, Input, TextArea } from "./Shared";

export const CasesManager = ({ data, loading, add, update, remove }) => {
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const handleSave = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const item = {
            title: formData.get('title'),
            type: formData.get('type'),
            year: formData.get('year'),
            outcome: formData.get('outcome'),
            court: formData.get('court'),
            description: formData.get('description'),
            impact: formData.get('impact'),
        };
        if (editingItem) await update(editingItem.id, item);
        else await add(item);
        setModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-[var(--font-display)] text-[var(--gold-400)]">Case Studies</h2>
                <button
                    onClick={() => { setEditingItem(null); setModalOpen(true); }}
                    className="px-6 py-2 border border-[var(--gold-400)] text-[var(--gold-400)] hover:bg-[var(--gold-400)] hover:text-[var(--dark-900)] transition-all uppercase tracking-wider text-sm font-bold flex items-center gap-2"
                >
                    <FaPlus /> Add Case
                </button>
            </div>

            <div className="space-y-4">
                {data.map((item) => (
                    <div key={item.id} className="bg-[var(--dark-800)] border border-[var(--gold-400)]/20 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[var(--gold-400)] transition-all group">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-[10px] uppercase tracking-wider border border-[var(--gold-400)] text-[var(--gold-400)] px-2 py-0.5">
                                    {item.type}
                                </span>
                                <span className="text-xs text-[var(--cream)]/50 font-mono">{item.year}</span>
                            </div>
                            <h3 className="text-xl font-[var(--font-display)] text-[var(--cream)] group-hover:text-[var(--gold-400)] transition-colors">{item.title}</h3>
                            <p className="text-sm text-[var(--cream)]/60 mt-1">{item.outcome} • <span className="italic">{item.court}</span></p>
                        </div>

                        <div className="flex gap-4 border-t border-[var(--gold-400)]/10 pt-4 md:pt-0 md:border-t-0 md:pl-4 md:border-l">
                            <button
                                onClick={() => { setEditingItem(item); setModalOpen(true); }}
                                className="text-[var(--cream)]/50 hover:text-[var(--gold-400)] flex items-center gap-2 text-sm uppercase tracking-wider font-bold"
                            >
                                <FaEdit /> Edit
                            </button>
                            <button
                                onClick={() => remove(item.id)}
                                className="text-[var(--cream)]/50 hover:text-red-400 flex items-center gap-2 text-sm uppercase tracking-wider font-bold"
                            >
                                <FaTrash /> Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title={editingItem ? "Edit Case" : "New Case"}>
                <form onSubmit={handleSave}>
                    <Input name="title" label="Case Title" defaultValue={editingItem?.title} required />
                    <div className="grid grid-cols-2 gap-4">
                        <Input name="type" label="Case Type" defaultValue={editingItem?.type} required placeholder="e.g. Electoral" />
                        <Input name="year" label="Year" defaultValue={editingItem?.year} />
                    </div>
                    <Input name="outcome" label="Outcome / Role" defaultValue={editingItem?.outcome} />
                    <Input name="court" label="Court / Institution" defaultValue={editingItem?.court} />
                    <TextArea name="description" label="Brief Description" rows={3} defaultValue={editingItem?.description} />
                    <TextArea name="impact" label="Impact / Significance" rows={2} defaultValue={editingItem?.impact} />

                    <div className="pt-6 flex justify-end gap-4">
                        <button type="button" onClick={() => setModalOpen(false)} className="text-[var(--cream)]/60 hover:text-[var(--cream)] text-sm">Cancel</button>
                        <button type="submit" className="bg-[var(--gold-400)] text-[var(--dark-900)] px-6 py-2 font-bold uppercase tracking-wider text-sm hover:bg-white transition-colors">Save Case</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};
