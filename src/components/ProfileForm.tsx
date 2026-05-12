'use client';

import { useState } from 'react';
import { useUserStore } from '@/store/userStore';
import {
  loginSchema,
  registerSchema,
  LoginFormData,
  RegisterFormData,
} from '@/lib/validators';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

export default function ProfileForm() {
  const [isLogin, setIsLogin] = useState(true);
  const {
    user,
    isLoggedIn,
    login,
    register: registerUser,
    logout,
  } = useUserStore();

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onLogin = async (data: LoginFormData) => {
    const success = await login(data.email, data.password);
    if (!success) {
      alert('Invalid credentials');
    }
  };

  const onRegister = async (data: RegisterFormData) => {
    const success = await registerUser(data);
    if (success) {
      alert('Registration successful!');
    }
  };

  if (isLoggedIn && user) {
    return (
      <div className="profile-form">
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '2rem',
            marginBottom: '30px',
          }}
        >
          Welcome, {user.name}!
        </h2>
        <div className="form-group">
          <label>Email</label>
          <p>{user.email}</p>
        </div>
        <div className="form-group">
          <label>Phone</label>
          <p>{user.phone}</p>
        </div>
        <div className="form-group">
          <label>Address</label>
          <p>{user.address}</p>
        </div>
        <button
          onClick={logout}
          className="secondary-btn"
          style={{ width: '100%', marginTop: '20px' }}
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="profile-form">
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <button
          onClick={() => setIsLogin(true)}
          className={isLogin ? 'primary-btn' : 'secondary-btn'}
        >
          Login
        </button>
        <button
          onClick={() => setIsLogin(false)}
          className={!isLogin ? 'primary-btn' : 'secondary-btn'}
        >
          Register
        </button>
      </div>

      {isLogin ? (
        <form onSubmit={loginForm.handleSubmit(onLogin)}>
          <div className="form-group">
            <label>Email</label>
            <input {...loginForm.register('email')} type="email" />
            {loginForm.formState.errors.email && (
              <span className="error-message">
                {loginForm.formState.errors.email.message}
              </span>
            )}
          </div>
          <div className="form-group">
            <label>Password</label>
            <input {...loginForm.register('password')} type="password" />
            {loginForm.formState.errors.password && (
              <span className="error-message">
                {loginForm.formState.errors.password.message}
              </span>
            )}
          </div>
          <button
            type="submit"
            className="checkout-btn"
            style={{ width: '100%' }}
          >
            Login
          </button>
        </form>
      ) : (
        <form onSubmit={registerForm.handleSubmit(onRegister)}>
          <div className="form-group">
            <label>Full Name</label>
            <input {...registerForm.register('name')} />
            {registerForm.formState.errors.name && (
              <span className="error-message">
                {registerForm.formState.errors.name.message}
              </span>
            )}
          </div>
          <div className="form-group">
            <label>Email</label>
            <input {...registerForm.register('email')} type="email" />
            {registerForm.formState.errors.email && (
              <span className="error-message">
                {registerForm.formState.errors.email.message}
              </span>
            )}
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input {...registerForm.register('phone')} />
            {registerForm.formState.errors.phone && (
              <span className="error-message">
                {registerForm.formState.errors.phone.message}
              </span>
            )}
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea {...registerForm.register('address')} />
            {registerForm.formState.errors.address && (
              <span className="error-message">
                {registerForm.formState.errors.address.message}
              </span>
            )}
          </div>
          <div className="form-group">
            <label>Password</label>
            <input {...registerForm.register('password')} type="password" />
            {registerForm.formState.errors.password && (
              <span className="error-message">
                {registerForm.formState.errors.password.message}
              </span>
            )}
          </div>
          <button
            type="submit"
            className="checkout-btn"
            style={{ width: '100%' }}
          >
            Register
          </button>
        </form>
      )}
    </div>
  );
}
