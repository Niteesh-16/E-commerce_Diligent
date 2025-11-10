import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const { register, user, loading } = useAuthStore();
  const { initRealtime, fetchCart } = useCartStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (user) {
      initRealtime();
      fetchCart();
      navigate('/');
    }
  }, [user]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const ok = await register(email, password);
    if (ok) {
      initRealtime();
      fetchCart();
      navigate('/');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Register</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input className="input input-bordered w-full" type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="input input-bordered w-full" type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className={`btn btn-primary w-full ${loading ? 'loading' : ''}`} type="submit">Create account</button>
      </form>
      <p className="mt-4 text-sm">
        Already have an account? <Link className="link" to="/login">Login</Link>
      </p>
    </div>
  );
}
