import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) navigate('/login');
    fetchTasks();
    // eslint-disable-next-line
  }, []);

  const fetchTasks = async () => {
    setMessage('');
    const res = await fetch('http://localhost:4000/api/v1/tasks', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const data = await res.json();
    if (res.ok) setTasks(data);
    else setMessage(data.message || 'Error fetching tasks');
  };

  const handleDelete = async (id) => {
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
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <h2>Admin Dashboard</h2>
      <button style={styles.logout} onClick={handleLogout}>Logout</button>
      <div style={styles.message}>{message}</div>
      <h3>All Tasks</h3>
      <ul style={styles.list}>
        {tasks.map(task => (
          <li key={task.id} style={styles.listItem}>
            <b>{task.title}</b> - {task.completed ? 'Done' : 'Open'}<br />
            <span>{task.description}</span><br />
            <span style={{fontSize:12, color:'#888'}}>Owner: {task.owner}</span><br />
            <button style={{...styles.button,background:'#d32f2f'}} onClick={() => handleDelete(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: { maxWidth: 600, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee' },
  list: { listStyle: 'none', padding: 0 },
  listItem: { background: '#f9f9f9', margin: '8px 0', padding: 12, borderRadius: 4 },
  button: { padding: 8, fontSize: 15, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', marginTop: 8 },
  logout: { float: 'right', background: '#d32f2f', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 16px', cursor: 'pointer', marginBottom: 16 },
  message: { marginTop: 16, color: '#388e3c', minHeight: 24 }
};
