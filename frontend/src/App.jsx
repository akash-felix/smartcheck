import React, { useEffect, useState } from 'react';
import api from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

export default function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async (task) => {
        const res = await api.post('/tasks', task);
        setTasks(prev => [res.data, ...prev]);
    }

    const updateTask = async (id, data) => {
        const res = await api.put(`/tasks/${id}`, data);
        setTasks(prev => prev.map(t => t._id === id ? res.data : t));
    }

    const deleteTask = async (id) => {
        await api.delete(`/tasks/${id}`);
        setTasks(prev => prev.filter(t => t._id !== id));
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-6">
                <h1 className="text-2xl font-bold mb-4">SmartTask</h1>

                <TaskForm onAdd={addTask} />

                {loading ? (
                    <p>Loading tasks...</p>
                ) : (
                    <TaskList tasks={tasks} onToggle={updateTask} onDelete={deleteTask} onEdit={updateTask} />
                )}
            </div>
        </div>
    )
}