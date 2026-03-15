'use client';

import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signup({ name, email, phone, password });
      router.push('/profile');
    } catch (err: any) {
      setError(err.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '0 5vw' }}>
      <div style={{ background: 'var(--card)', border: '1px solid rgba(59,13,13,0.08)', borderRadius: '12px', padding: '40px', width: '100%', maxWidth: '440px', boxShadow: '0 12px 40px rgba(59,13,13,0.08)' }}>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>✨</div>
          <h1 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2.2rem', color: 'var(--burg)', marginBottom: '8px' }}>Join Raasa</h1>
          <p style={{ color: 'var(--tl)', fontSize: '0.95rem' }}>Create an account for farm-fresh deliveries.</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(255, 0, 0, 0.05)', border: '1px solid rgba(255, 0, 0, 0.2)', color: 'red', padding: '12px', borderRadius: '6px', fontSize: '0.85rem', marginBottom: '20px', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="field-group" style={{ marginBottom: 0 }}>
            <label className="field-label">Full Name</label>
            <input
              type="text"
              className="field-input"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label className="field-label">Email Address</label>
            <input
              type="email"
              className="field-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label className="field-label">Mobile Number</label>
            <input
              type="tel"
              className="field-input"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label className="field-label">Password</label>
            <input
              type="password"
              className="field-input"
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', marginTop: '10px' }}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.9rem', color: 'var(--tm)' }}>
          Already have an account? <Link href="/login" style={{ color: 'var(--saffron)', fontWeight: 600, textDecoration: 'none' }}>Log in</Link>
        </p>

      </div>
    </div>
  );
}
