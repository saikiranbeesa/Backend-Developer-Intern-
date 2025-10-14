import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Dashboard: Main UI for managing tasks

export default function Dashboard() {
  // State for tasks and form fields
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [message, setMessage] = useState('');
  // State for editing a task
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [editingDescription, setEditingDescription] = useState('');
  const [editingCompleted, setEditingCompleted] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  useEffect(() => {
    if (!token) navigate('/login');
    fetchTasks();
    // eslint-disable-next-line
  }, []);

  // Fetch all tasks for the user
  const fetchTasks = async () => {
    setMessage('');
    const res = await fetch('http://localhost:4000/api/v1/tasks', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const data = await res.json();
    if (res.ok) setTasks(data);
    else setMessage(data.message || 'Error fetching tasks');
  };

  // Create a new task
  const handleCreate = async (e) => {
    e.preventDefault();
    setMessage('');
    const res = await fetch('http://localhost:4000/api/v1/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ title: newTitle, description: newDescription })
    });
    const data = await res.json();
    if (res.ok) {
      setNewTitle(''); setNewDescription('');
      fetchTasks();
      setMessage('Task created!');
    } else {
      setMessage(data.message || (data.errors && data.errors[0]?.msg) || 'Error');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Start editing a task
  function startEdit(task) {
    setEditingId(task.id);
    setEditingTitle(task.title);
    setEditingDescription(task.description || '');
    setEditingCompleted(!!task.completed);
  }

  // Update a task
  async function handleUpdate(id) {
    setMessage('');
    const res = await fetch(`http://localhost:4000/api/v1/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ title: editingTitle, description: editingDescription, completed: editingCompleted })
    });
    const data = await res.json();
    if (res.ok) {
      setEditingId(null);
      fetchTasks();
      setMessage('Task updated!');
    } else {
      setMessage(data.message || (data.errors && data.errors[0]?.msg) || 'Error');
    }
  }

  // Delete a task
  async function handleDelete(id) {
    setMessage('');
    if (!window.confirm('Delete this task?')) return;
    const res = await fetch(`http://localhost:4000/api/v1/tasks/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const data = await res.json();
    if (res.ok) {
      fetchTasks();
      setMessage('Task deleted!');
    } else {
      setMessage(data.message || 'Error deleting task');
    }
  }

  return (
    <div style={styles.container}>
      <h2>Welcome to Your Task Dashboard</h2>
      <button style={styles.logout} onClick={handleLogout}>Logout</button>
      <form onSubmit={handleCreate} style={styles.form}>
        <input placeholder="Task Title" value={newTitle} onChange={e => setNewTitle(e.target.value)} style={styles.input} required />
        <textarea placeholder="Description" value={newDescription} onChange={e => setNewDescription(e.target.value)} style={styles.input} />
        <button type="submit" style={styles.button}>Add Task</button>
      </form>
      <div style={styles.message}>{message}</div>
      <h3>My Tasks</h3>
      <ul style={styles.list}>
        {tasks.map(task => (
          <li key={task.id} style={styles.listItem}>
            {editingId === task.id ? (
              <form onSubmit={e => { e.preventDefault(); handleUpdate(task.id); }} style={{display:'flex',flexDirection:'column',gap:8}}>
                <input value={editingTitle} onChange={e => setEditingTitle(e.target.value)} style={styles.input} required />
                <textarea value={editingDescription} onChange={e => setEditingDescription(e.target.value)} style={styles.input} />
                <label style={{margin:'8px 0'}}>
                  <input type="checkbox" checked={editingCompleted} onChange={e => setEditingCompleted(e.target.checked)} /> Completed
                </label>
                <div>
                  <button type="submit" style={styles.button}>Save</button>
                  <button type="button" style={{...styles.button,background:'#aaa',marginLeft:8}} onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <b>{task.title}</b> - {task.completed ? 'Done' : 'Open'}<br />
                <span>{task.description}</span><br />
                <button style={styles.button} onClick={() => startEdit(task)}>Edit</button>
                <button style={{...styles.button,background:'#d32f2f',marginLeft:8}} onClick={() => handleDelete(task.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: { maxWidth: 600, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee' },
  form: { display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 },
  input: { padding: 10, fontSize: 16, borderRadius: 4, border: '1px solid #ccc' },
  button: { padding: 12, fontSize: 16, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  message: { marginTop: 16, color: '#388e3c', minHeight: 24 },
  list: { listStyle: 'none', padding: 0 },
  listItem: { background: '#f9f9f9', margin: '8px 0', padding: 12, borderRadius: 4 },
  logout: { float: 'right', background: '#d32f2f', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 16px', cursor: 'pointer', marginBottom: 16 }
};
