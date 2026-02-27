
const API_URL = 'http://localhost:5005/api/tasks';

export const getTasks = async () => {
    const response = await fetch(API_URL);
    return await response.json();
};

export const createTask = async (title) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, isCompleted: false })
    });
    return await response.json();
};

export const updateTask = async (task) => {
    await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
    });
};

export const deleteTask = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
};
