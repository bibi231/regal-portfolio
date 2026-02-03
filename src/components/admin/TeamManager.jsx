import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { FaPlus, FaEdit, FaTrash, FaGripVertical } from "react-icons/fa";
import { Card, Modal } from "./Shared";

export const TeamManager = ({ data, loading, add, update, remove, reorder }) => {
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const handleSave = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const item = {
            name: formData.get('name'),
            role: formData.get('role'),
            bio: formData.get('bio'),
            practiceAreas: formData.get('practiceAreas').split(',').map(s => s.trim()),
            email: formData.get('email'),
            featured: formData.get('featured') === 'on',
            // Image handling meant to be here
        };

        if (editingItem) await update(editingItem.id, item);
        else await add({ ...item, order: data.length });
        setModalOpen(false);
    };

    const onDragEnd = (result) => {
        if (!result.destination) return;
        const items = Array.from(data);
        const [reordered] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reordered);
        reorder(items);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-[var(--font-display)] text-[var(--gold-400)]">Team Directory</h2>
                <button
                    onClick={() => { setEditingItem(null); setModalOpen(true); }}
                    className="px-6 py-2 border border-[var(--gold-400)] text-[var(--gold-400)] hover:bg-[var(--gold-400)] hover:text-[var(--dark-900)] transition-all uppercase tracking-wider text-sm font-bold flex items-center gap-2"
                >
                    <FaPlus /> Add Member
                </button>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="team-list">
                    {(provided) => (
                        <div {...provided.droppableProps} ref={provided.innerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {data.map((member, index) => (
                                <Draggable key={member.id} draggableId={member.id} index={index}>
                                    {(provided) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            className="bg-[var(--dark-800)] border border-[var(--gold-400)]/20 p-6 group hover:border-[var(--gold-400)] transition-all relative"
                                        >
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="flex items-center gap-4">
                                                    <div {...provided.dragHandleProps} className="text-[var(--gold-400)]/30 hover:text-[var(--gold-400)] cursor-grab">
                                                        <FaGripVertical />
                                                    </div>
                                                    <div className="w-12 h-12 bg-[var(--dark-900)] border border-[var(--gold-400)]/30 flex items-center justify-center overflow-hidden">
                                                        {member.image ? (
                                                            <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <span className="text-[var(--gold-400)] font-bold">{member.name?.[0]}</span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button onClick={() => { setEditingItem(member); setModalOpen(true); }} className="text-[var(--cream)]/50 hover:text-[var(--gold-400)]"><FaEdit /></button>
                                                    <button onClick={() => remove(member.id)} className="text-[var(--cream)]/50 hover:text-red-400"><FaTrash /></button>
                                                </div>
                                            </div>

                                            <h3 className="text-lg font-[var(--font-display)] text-[var(--cream)] mb-1">{member.name}</h3>
                                            <p className="text-[var(--gold-400)] text-xs uppercase tracking-wider mb-2">{member.role}</p>

                                            <div className="flex flex-wrap gap-1 mt-3">
                                                {member.practiceAreas?.slice(0, 3).map((area, i) => (
                                                    <span key={i} className="text-[10px] uppercase border border-[var(--gold-400)]/20 px-2 py-0.5 text-[var(--cream)]/60">
                                                        {area}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>

            <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title={editingItem ? "Edit Partner" : "New Partner"}>
                <form onSubmit={handleSave} className="space-y-4">
                    <Input name="name" label="Full Name" defaultValue={editingItem?.name} required />
                    <Input name="role" label="Role / Title" defaultValue={editingItem?.role} required />
                    <TextArea name="bio" label="Biography" defaultValue={editingItem?.bio} />
                    <Input name="practiceAreas" label="Practice Areas (comma separated)" defaultValue={editingItem?.practiceAreas?.join(', ')} />
                    <Input name="email" label="Email Address" defaultValue={editingItem?.email} />

                    <div className="flex items-center gap-3 pt-2">
                        <input type="checkbox" name="featured" defaultChecked={editingItem?.featured} className="accent-[var(--gold-400)] w-4 h-4" />
                        <label className="text-[var(--cream)] text-sm">Feature on Homepage</label>
                    </div>

                    <div className="pt-6 flex justify-end gap-4">
                        <button type="button" onClick={() => setModalOpen(false)} className="text-[var(--cream)]/60 hover:text-[var(--cream)] text-sm">Cancel</button>
                        <button type="submit" className="bg-[var(--gold-400)] text-[var(--dark-900)] px-6 py-2 font-bold uppercase tracking-wider text-sm hover:bg-white transition-colors">Save</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

const Input = ({ label, ...props }) => (
    <div>
        <label className="block text-[var(--gold-400)] text-xs uppercase tracking-wider mb-2">{label}</label>
        <input {...props} className="w-full bg-[var(--dark-900)] border border-[var(--gold-400)]/30 text-[var(--cream)] px-4 py-3 focus:border-[var(--gold-400)] outline-none transition-colors rounded-none" />
    </div>
);

const TextArea = ({ label, ...props }) => (
    <div>
        <label className="block text-[var(--gold-400)] text-xs uppercase tracking-wider mb-2">{label}</label>
        <textarea {...props} rows={4} className="w-full bg-[var(--dark-900)] border border-[var(--gold-400)]/30 text-[var(--cream)] px-4 py-3 focus:border-[var(--gold-400)] outline-none transition-colors rounded-none" />
    </div>
);
