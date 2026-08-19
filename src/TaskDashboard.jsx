import { useState, useEffect } from 'react';

export default function TaskDashboard() {
    // 1. Load initial tasks from localStorage (or fallback to defaults)
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('myReactTasks');
        return saved ? JSON.parse(saved) : [];
    });

    const [input, setInput] = useState('');

    // 2. Automatically save tasks to localStorage whenever 'tasks' changes!
    useEffect(() => {
        localStorage.setItem('myReactTasks', JSON.stringify(tasks));
    }, [tasks]);

    // --- Logic Functions ---

    const addTask = () => {
        if (!input.trim()) return;
        const newTask = { id: Date.now(), text: input, isCompleted: false };
        setTasks([...tasks, newTask]);
        setInput('');
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
            )
        );
    };

    const clearCompleted = () => {
        setTasks(tasks.filter((task) => !task.isCompleted));
    };

    return (
        <div className="min-h-screen bg-amber-100 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-6">
                {/* Header */}
                <h1 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <i class="fa-solid fa-list-check"></i>
                    Personal Task Dashboard
                </h1>

                {/* Input Bar */}
                <div className="flex gap-2 mb-6">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addTask()}
                        placeholder="Add a new task..."
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        onClick={addTask}
                        className="bg-blue-600 hover:bg-white hover:text-blue-600 hover:border-blue-600 text-white font-semibold px-6 py-3 rounded-xl transition"
                    >
                        + Add Task
                    </button>
                </div>

                {/* Task Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tasks.map((task) => (
                        <div
                            key={task.id}
                            className={`p-4 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm ${task.isCompleted ? 'bg-red-50' : 'bg-slate-50'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={task.isCompleted}
                                    onChange={() => toggleTask(task.id)}
                                    className="w-5 h-5 rounded cursor-pointer accent-blue-600"
                                />
                                <span
                                    className={
                                        task.isCompleted
                                            ? 'line-through text-slate-400'
                                            : 'text-slate-700 font-medium'
                                    }
                                >
                                    {task.text}
                                </span>
                            </div>
                            <button
                                onClick={() => deleteTask(task.id)}
                                className="text-red-500 hover:text-red-700 font-bold px-2 py-1 rounded"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}