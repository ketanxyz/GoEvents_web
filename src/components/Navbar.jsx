import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isAuthPage = ['/login', '/signup'].includes(location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const navLinks = [
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'About', href: '/#about' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || isAuthPage
          ? 'bg-white/90 dark:bg-navy-900/90 backdrop-blur-md shadow-md shadow-black/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/logo.jpg" alt="GoEvent Logo" className="w-9 h-9 rounded-lg object-contain" />
          <span className="font-heading font-extrabold text-xl tracking-tight text-gray-900 dark:text-white">
            Go<span className="text-brand-500">Event</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map(l => (
            <a key={l.label} href={l.href}
              className="font-body text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-500 dark:hover:text-brand-400 transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button onClick={toggle}
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle theme">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="hidden md:block">
            <Link to="/login" className="btn-primary text-sm py-2 px-5">Login / Sign Up</Link>
          </div>
          <button
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10"
            onClick={() => setMobileOpen(o => !o)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-navy-900 border-t border-gray-100 dark:border-white/10 px-6 py-5 flex flex-col gap-4">
          {navLinks.map(l => (
            <a key={l.label} href={l.href}
              className="font-body text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-brand-500 transition-colors">
              {l.label}
            </a>
          ))}
          <div className="pt-2 border-t border-gray-100 dark:border-white/10">
            <Link to="/login" className="block text-center btn-primary text-sm py-2.5">Login / Sign Up</Link>
          </div>
        </div>
      )}
    </header>
  );
}
