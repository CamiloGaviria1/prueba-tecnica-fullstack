import React, { useState } from 'react';

const TaskForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd(title);
        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <input
                type="text"
                className="task-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Escribe una nueva tarea..."
            />
            <button type="submit" className="add-btn">Agregar</button>
        </form>
    );
};

export default TaskForm;