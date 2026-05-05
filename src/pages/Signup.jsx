import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Phone, ArrowRight, Loader } from 'lucide-react';
import { createUser } from '../mailer/api.js';

export default function Signup() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: '', name: '', phone: '', password: '' });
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
      const data = await createUser(form);
      if (data && (data.STATUS === 200 || data.success)) {
        navigate('/login');
      } else {
        setError(data?.message || 'Signup failed. Please try again.');
      }
    } catch (err) {
      setError('Unable to connect. Please check your internet and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-navy-900">
        <img
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=80"
          alt="Event crowd"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/80 via-navy-900/70 to-navy-900/90" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo.jpg" alt="GoEvent" className="w-9 h-9 rounded-lg object-contain" />
            <span className="font-heading font-extrabold text-xl text-white">Go<span className="text-brand-400">Event</span></span>
          </Link>
          <div>
            <h2 className="font-display text-6xl text-white leading-none mb-4">
              JOIN THE<br /><span className="text-brand-400">MOVEMENT</span>
            </h2>
            <p className="font-body text-white/60 text-lg leading-relaxed max-w-sm">
              Create your first event in minutes. Join 10,000+ organizers already on GoEvent.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex -space-x-3">
                {['#f97316', '#3b82f6', '#10b981', '#8b5cf6'].map((c, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-2 border-navy-900 flex items-center justify-center text-xs font-heading font-bold text-white" style={{ background: c }}>
                    {['AK', 'RS', 'PV', 'MG'][i]}
                  </div>
                ))}
              </div>
              <p className="font-body text-sm text-white/60">+10,000 organizers</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[{ label: 'Events Created', value: '50K+' }, { label: 'Tickets Sold', value: '2M+' }].map(s => (
              <div key={s.label} className="glass rounded-2xl p-4">
                <p className="font-display text-3xl text-brand-400">{s.value}</p>
                <p className="font-body text-xs text-white/50 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16" style={{ background: 'var(--color-bg)' }}>
        <div className="w-full max-w-md">
          <Link to="/" className="flex lg:hidden items-center gap-2 mb-10">
            <img src="/logo.jpg" alt="GoEvent" className="w-8 h-8 rounded-lg object-contain" />
            <span className="font-heading font-extrabold text-xl text-gray-900 dark:text-white">Go<span className="text-brand-400">Event</span></span>
          </Link>

          <div className="mb-8">
            <h1 className="font-heading font-extrabold text-3xl text-gray-900 dark:text-white mb-2">
              Create Your Account
            </h1>
            <p className="font-body text-sm" style={{ color: 'var(--color-muted)' }}>
              Already have an account?{' '}
              <Link to="/login" className="text-brand-500 hover:text-brand-600 font-semibold transition-colors">
                Login here
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Error banner */}
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 font-body text-sm">
                {error}
              </div>
            )}

            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="email" name="email" placeholder="example@gmail.com"
                value={form.email} onChange={handleChange} required className="input-field pl-11" />
            </div>

            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" name="name" placeholder="Enter Full Name"
                value={form.name} onChange={handleChange} required className="input-field pl-11" />
            </div>

            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="tel" name="phone" placeholder="Enter Mobile Number"
                value={form.phone} onChange={handleChange} required className="input-field pl-11" />
            </div>

            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={show ? 'text' : 'password'}
                name="password" placeholder="Create Password"
                value={form.password} onChange={handleChange} required className="input-field pl-11 pr-11" />
              <button type="button" onClick={() => setShow(s => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <p className="font-body text-xs pt-1" style={{ color: 'var(--color-muted)' }}>
              By signing up, you agree to our{' '}
              <a href="#" className="text-brand-500 hover:underline">Terms of Service</a> and{' '}
              <a href="#" className="text-brand-500 hover:underline">Privacy Policy</a>.
            </p>

            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? <Loader size={18} className="animate-spin" /> : <><span>Create Account</span><ArrowRight size={18} /></>}
            </button>
          </form>

          <p className="mt-6 text-center font-body text-sm" style={{ color: 'var(--color-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="text-brand-500 hover:text-brand-600 font-semibold transition-colors">
              Login →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
