'use client';

import { ChangeEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

import styles from './auth.module.scss';

import useAuthStore from '@/store/useAuthStore';

import { loginApi } from '@/api/loginApi';

const Auth = () => {
  const { setUser } = useAuthStore();
  const [form, setForm] = useState({
    username: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (form.username.length < 3, form.password.length < 3) {
        throw new Error('Minimum 3 characters required');
      }

      const data = await loginApi.login({
        username: form.username,
        password: form.password,
      });

      setUser({
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        image: data.image,
      });

      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.auth}>
        <h2 className={styles.authTitle}>Sign In</h2>
        <form className={styles.authForm} onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
            minLength={3}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className={styles.authSubmit} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
          {error && <p className={styles.authError}>{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default Auth;
