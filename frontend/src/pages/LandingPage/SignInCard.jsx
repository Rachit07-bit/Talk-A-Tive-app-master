import React, { useState, useEffect } from 'react';
import { EyeIcon, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuthStore } from '../../store/useAuthStore';
import { axiosInstance } from '../../lib/axios';

export default function SignInCard() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login, setsignin } = useAuthStore();

  // Google Button Renderer
  useEffect(() => {
    const scriptId = 'google-identity-service';

    const renderGoogleButton = () => {
      if (window.google && document.getElementById('google-button-placeholder')) {
        window.google.accounts.id.initialize({
          client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
          callback: handleCredentialResponse,
        });

        // Prevent rendering the button multiple times
        const placeholder = document.getElementById('google-button-placeholder');
        if (placeholder && placeholder.childElementCount === 0) {
          window.google.accounts.id.renderButton(placeholder, {
            theme: 'outline',
            size: 'large',
            text: 'signin_with',
            width: '100%',
          });
        }
      }
    };

    // Load script only once
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.id = scriptId;
      script.async = true;
      script.defer = true;
      script.onload = renderGoogleButton;
      document.body.appendChild(script);
    } else {
      renderGoogleButton();
    }
  }, []);

  const handleCredentialResponse = async (response) => {
    const token = response.credential;
    try {
      await axiosInstance.post('/auth/googleLogin', { token });
      toast.success('Google login successful!');
      await useAuthStore.getState().checkAuth();
    } catch (err) {
      toast.error('Please create an account first.');
      navigate('/signup');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm(formData)) return;
    login(formData);
  };

  const validateForm = ({ email, password }) => {
    if (!email) return toast.error('Email is required');
    if (!/\S+@\S+\.\S+/.test(email)) return toast.error('Invalid Email format');
    if (!password) return toast.error('Password is required');
    if (password.length < 6) return toast.error('Password must be at least 6 characters');
    return true;
  };

  return (
    <div className="w-full max-w-md bg-base-100 border border-base-300 rounded-xl shadow-lg p-6 space-y-5 mx-auto transition-all duration-300 hover:shadow-xl">
      <form onSubmit={handleSubmit} className="space-y-5">
        <h2 className="text-3xl font-bold text-center text-primary">Sign In</h2>

        {/* Email Field */}
        <div className="form-control">
          <label htmlFor="email" className="label">
            <span className="label-text font-semibold">Email</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            className="input input-bordered w-full"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>

        {/* Password Field */}
        <div className="form-control">
          <label htmlFor="password" className="label">
            <span className="label-text font-semibold">Password</span>
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="input input-bordered w-full pr-12"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-primary"
            >
              {showPassword ? <EyeOff size={20} /> : <EyeIcon size={20} />}
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <div className="form-control">
          <label className="label cursor-pointer flex items-center gap-2">
            <input type="checkbox" className="checkbox checkbox-sm" />
            <span className="label-text">Remember me</span>
          </label>
        </div>

        {/* Submit */}
        <button className="btn btn-primary btn-block">Sign In</button>

        <p className="text-sm text-center">
          Don’t have an account?{' '}
          <span onClick={() => setsignin(false)} className="link link-primary cursor-pointer">
            Sign up
          </span>
        </p>

        <div className="divider">or</div>

        {/* Google Sign-in */}
        <div id="google-button-placeholder" className="flex justify-center" />
      </form>
    </div>
  );
}
