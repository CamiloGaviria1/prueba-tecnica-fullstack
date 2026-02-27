import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { getTasks, createTask, updateTask, deleteTask } from './services/taskService';
import './App.css'; 

function App() {
    
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const loadTasks = async () => {
            try {
                const data = await getTasks();
                setTasks(data);
            } catch (error) {
                console.error("Error al cargar las tareas.", error);
            }
        };
        loadTasks();
    }, []);

    const handleAddTask = async (title) => {
        try {
            const newTask = await createTask(title);
            setTasks([...tasks, newTask]);
        } catch (error) {
            console.error("Error al crear tarea:", error);
        }
    };

    const handleToggleTask = async (task) => {
        const updatedTask = { ...task, isCompleted: !task.isCompleted };
        await updateTask(updatedTask);
        setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    };

    const handleDeleteTask = async (id) => {
        await deleteTask(id);
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="app-container">
            <h1 className="app-title">Mis Tareas</h1>
            <TaskForm onAdd={handleAddTask} />
            <TaskList
                tasks={tasks}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
            />
        </div>
    );
}

export default App;