import React, { useState } from "react";

const TodoApp = () => {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    // Add task
    const handleAddTask = (e) => {
        e.preventDefault();
        if (task.trim() === "") return; // Prevent empty tasks
        setTasks([...tasks, { id: Date.now(), text: task }]);
        setTask(""); // Clear input
    };

    // Delete task
    const handleDeleteTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
                To-Do List
            </h2>
            
            {/* Input Form */}
            <form onSubmit={handleAddTask} className="flex mb-4">
                <input
                    type="text"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Enter a task"
                    className="flex-grow px-4 py-2 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded-r hover:bg-blue-600 transition-colors"
                >
                    Add
                </button>
            </form>

            {/* Task List */}
            <ul className="space-y-2">
                {tasks.map((t) => (
                    <li
                        key={t.id}
                        className="flex justify-between items-center p-3 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
                    >
                        <span>{t.text}</span>
                        <button
                            onClick={() => handleDeleteTask(t.id)}
                            className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

            {/* Empty state */}
            {tasks.length === 0 && (
                <p className="mt-4 text-center text-gray-500">
                    No tasks yet. Add a task to get started!
                </p>
            )}
        </div>
    );
};

export default TodoApp;
