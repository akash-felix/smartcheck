import React, { useState } from 'react';

export default function TaskList({ tasks = [], onToggle, onDelete, onEdit }) {
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');

    const startEdit = (task) => {
        setEditingId(task._id);
        setEditText(task.title);
    }

    const saveEdit = async (id) => {
        if (!editText.trim()) return;
        await onEdit(id, { title: editText.trim() });
        setEditingId(null);
    }

    return (
        <div>
            {tasks.length === 0 && <p className="text-gray-500">No tasks yet.</p>}

            <ul className="space-y-3">
                {tasks.map(task => (
                    <li key={task._id} className="p-3 bg-gray-50 rounded flex items-start justify-between">
                        <div className="flex-1">
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={Boolean(task.completed)}
                                    onChange={() => onToggle(task._id, { completed: !task.completed })}
                                />
                                {editingId === task._id ? (
                                    <input value={editText} onChange={e => setEditText(e.target.value)} className="border p-1 rounded flex-1" />
                                ) : (
                                    <div>
                                        <div className={`font-medium ${task.completed ? 'line-through text-gray-400' : ''}`}>{task.title}</div>
                                        {task.description && <div className="text-sm text-gray-500">{task.description}</div>}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center gap-2 ml-4">
                            {editingId === task._id ? (
                                <>
                                    <button onClick={() => saveEdit(task._id)} className="px-3 py-1 bg-green-500 text-white rounded">Save</button>
                                    <button onClick={() => setEditingId(null)} className="px-3 py-1 bg-gray-200 rounded">Cancel</button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => startEdit(task)} className="px-3 py-1 bg-yellow-400 rounded">Edit</button>
                                    <button onClick={() => onDelete(task._id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                                </>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
