import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    const res = await fetch('http://localhost:4000/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok && data.token) {
      localStorage.setItem('token', data.token);
      setMessage('Login successful!');
      // Redirect based on role
      const role = data.user?.role;
      setTimeout(() => {
        if (role === 'admin') {
          navigate('/admin-dashboard');
        } else {
          navigate('/dashboard');
        }
      }, 1200);
    } else {
      setMessage(data.message || (data.errors && data.errors[0]?.msg) || 'Error');
    }
  };

  return (
    <div style={heroStyles.hero}>
      <div style={heroStyles.left}>
        <h1 style={heroStyles.title}>Welcome to Scalable API Demo</h1>
        <p style={heroStyles.subtitle}>Register or log in to manage your tasks securely.<br />Built with React & Node.js, protected by JWT.</p>
      </div>
      <div style={heroStyles.right}>
        <div style={styles.container}>
          <h2>Login</h2>
          <form onSubmit={handleLogin} style={styles.form}>
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={styles.input} required />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} style={styles.input} required />
            <button type="submit" style={styles.button}>Login</button>
          </form>
          <div style={styles.message}>{message}</div>
          <button style={styles.link} onClick={() => navigate('/register')}>Don't have an account? Register</button>
        </div>
      </div>
    </div>
  );
}

const heroStyles = {
  hero: { display: 'flex', flexWrap: 'wrap', minHeight: '100vh', background: 'linear-gradient(90deg,#1976d2 0%,#fff 100%)' },
  left: { flex: 1, minWidth: 280, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#fff', padding: 40 },
  right: { flex: 1, minWidth: 320, display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#fff', padding: 40 },
  title: { fontSize: 32, fontWeight: 700, marginBottom: 16 },
  subtitle: { fontSize: 18, fontWeight: 400, marginBottom: 32 }
};

const styles = {
  container: { width: '100%', maxWidth: 400, padding: 24, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee' },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  input: { padding: 10, fontSize: 16, borderRadius: 4, border: '1px solid #ccc' },
  button: { padding: 12, fontSize: 16, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  message: { marginTop: 16, color: '#d32f2f', minHeight: 24 },
  link: { marginTop: 16, background: 'none', border: 'none', color: '#1976d2', cursor: 'pointer', textDecoration: 'underline' }
};
