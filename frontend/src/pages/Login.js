import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await api.post('/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      alert('Logged in');
      nav('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };
  return (
    <div className="col-md-6 offset-md-3">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div className="mb-3"><input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" /></div>
        <div className="mb-3"><input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" /></div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
