import React, { useState } from 'react';

export default function TaskForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [saving, setSaving] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        setSaving(true);
        try {
            await onAdd({ title: title.trim(), description: description.trim() });
            setTitle('');
            setDescription('');
        } catch (err) {
            console.error(err);
        } finally {
            setSaving(false);
        }
    }

    return (
        <form onSubmit={submit} className="mb-4">
            <div className="flex gap-2">
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" className="flex-1 p-2 border rounded" />
                <button className="px-4 py-2 bg-blue-600 text-white rounded" disabled={saving}>{saving ? 'Saving...' : 'Add'}</button>
            </div>
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Optional description" className="w-full mt-2 p-2 border rounded" />
        </form>
    )
}