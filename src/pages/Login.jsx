import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader } from 'lucide-react';
import { loginUser } from '../mailer/api.js';

export default function Login() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    setError('');
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await loginUser(form);
      if (data && (data.STATUS === 200 || data.success)) {
        // Store user session
        localStorage.setItem('goevent_user', JSON.stringify(data));
        navigate('/');
      } else {
        setError(data?.message || 'Invalid email or password. Please try again.');
      }
    } catch (err) {
      setError('Unable to connect. Please check your internet and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-navy-900">
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80"
          alt="Event"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900/80 via-navy-900/60 to-brand-900/60" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo.jpg" alt="GoEvent" className="w-9 h-9 rounded-lg object-contain" />
            <span className="font-heading font-extrabold text-xl text-white">Go<span className="text-brand-400">Event</span></span>
          </Link>
          <div>
            <h2 className="font-display text-6xl text-white leading-none mb-4">
              WELCOME<br /><span className="text-brand-400">BACK</span>
            </h2>
            <p className="font-body text-white/60 text-lg leading-relaxed max-w-sm">
              Log in to manage your events, check attendee lists, and track your ticket sales.
            </p>
          </div>
          <div className="flex gap-3">
            {['🎵', '🎤', '🎉', '🏆'].map((e, i) => (
              <div key={i} className="w-12 h-12 rounded-xl glass flex items-center justify-center text-xl">{e}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16" style={{ background: 'var(--color-bg)' }}>
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link to="/" className="flex lg:hidden items-center gap-2 mb-10">
            <img src="/logo.jpg" alt="GoEvent" className="w-8 h-8 rounded-lg object-contain" />
            <span className="font-heading font-extrabold text-xl text-gray-900 dark:text-white">Go<span className="text-brand-400">Event</span></span>
          </Link>

          <div className="mb-8">
            <h1 className="font-heading font-extrabold text-3xl text-gray-900 dark:text-white mb-2">
              Login to Your Account
            </h1>
            <p className="font-body text-sm" style={{ color: 'var(--color-muted)' }}>
              New to app?{' '}
              <Link to="/signup" className="text-brand-500 hover:text-brand-600 font-semibold transition-colors">
                Create new account
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error banner */}
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 font-body text-sm">
                {error}
              </div>
            )}

            {/* Email */}
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={form.email}
                onChange={handleChange}
                required
                className="input-field pl-11"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={show ? 'text' : 'password'}
                name="password"
                placeholder="Your Password"
                value={form.password}
                onChange={handleChange}
                required
                className="input-field pl-11 pr-11"
              />
              <button type="button" onClick={() => setShow(s => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="font-body text-sm text-brand-500 hover:text-brand-600 font-semibold">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? <Loader size={18} className="animate-spin" /> : <><span>Login</span><ArrowRight size={18} /></>}
            </button>
          </form>

          <p className="mt-6 text-center font-body text-sm" style={{ color: 'var(--color-muted)' }}>
            Don't have an account?{' '}
            <Link to="/signup" className="text-brand-500 hover:text-brand-600 font-semibold transition-colors">
              Sign Up →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
