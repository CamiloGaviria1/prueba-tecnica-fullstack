import React from 'react';

const TaskItem = ({ task, onToggle, onDelete }) => {
    return (
        <li className="task-item">
            <span
                className={`task-text ${task.isCompleted ? 'completed' : ''}`}
                onClick={() => onToggle(task)}
            >
                {task.title}
            </span>
            <button className="delete-btn" onClick={() => onDelete(task.id)}>
                Eliminar
            </button>
        </li>
    );
};

export default TaskItem;