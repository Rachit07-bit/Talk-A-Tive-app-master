import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { EyeIcon, EyeOff, Loader2 } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
  });

  const { signup, isSigningUp, setsignin } = useAuthStore();

  const validateForm = ({ fullname, email, password }) => {
    if (!fullname.trim()) return toast.error('Full Name is required');
    if (!email.trim()) return toast.error('Email is required');
    if (!/\S+@\S+\.\S+/.test(email)) return toast.error('Invalid Email format');
    if (!password) return toast.error('Password is required');
    if (password.length < 6) return toast.error('Password must be at least 6 characters');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const valid = validateForm(formData);
    if (valid) {
      signup(formData);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200 px-4">
      <div className="card w-full max-w-md shadow-2xl bg-base-100 border border-base-300">
        <form onSubmit={handleSubmit} className="card-body space-y-5">
          <h2 className="card-title text-3xl text-primary text-center">Sign Up</h2>

          {/* Full Name */}
          <div className="form-control">
            <label htmlFor="name" className="label">
              <span className="label-text font-semibold">Full Name</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="Jon Snow"
              className="input input-bordered w-full"
              value={formData.fullname}
              onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
              required
            />
          </div>

          {/* Email */}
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

          {/* Password */}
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
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 text-base-content/60 hover:text-primary transition-transform hover:scale-110"
              >
                {showPassword ? <EyeOff size={20} /> : <EyeIcon size={20} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={isSigningUp}
          >
            {isSigningUp ? (
              <>
                <Loader2 className="animate-spin size-4 mr-2" />
                Signing up...
              </>
            ) : (
              'Sign Up'
            )}
          </button>

          <div className="divider">or</div>

          {/* Link to login */}
          <p className="text-center text-sm">
            Already have an account?{' '}
            <a onClick={()=>{setsignin(true)}} className="link link-primary font-medium">
              Sign In
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
