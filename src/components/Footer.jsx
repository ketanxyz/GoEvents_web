import { Link } from 'react-router-dom';
import { Download, Mail, Phone, MapPin } from 'lucide-react';

const links = {
  Product: ['Features', 'Pricing', 'How It Works', 'Changelog'],
  Company: ['About Us', 'Blog', 'Careers', 'Press'],
  Support: ['Help Center', 'Contact', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 dark:bg-black/50 text-gray-400">
      {/* Top border glow */}
      <div className="h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center font-display text-white text-xl leading-none">G</div>
              <span className="font-heading font-extrabold text-xl text-white">
                Go<span className="text-brand-400">Event</span>
              </span>
            </Link>
            <p className="font-body text-sm leading-relaxed mb-6 max-w-xs">
              The all-in-one platform to create, manage, and sell tickets for any event — from intimate gatherings to massive concerts.
            </p>

            {/* Contact */}
            <div className="space-y-2 text-sm font-body">
              <div className="flex items-center gap-2"><Mail size={14} className="text-brand-400" /> support@goevent.app</div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-brand-400" /> +91 98765 43210</div>
              <div className="flex items-center gap-2"><MapPin size={14} className="text-brand-400" /> New Delhi, India</div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="font-heading font-bold text-white text-sm mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="font-body text-sm hover:text-brand-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Download buttons */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://expo.dev/accounts/kaushal21092003/projects/GoEventApp/builds/37097698-6016-4950-a5b8-d36a6bc0d6c2"
              className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-heading font-semibold px-5 py-2.5 rounded-full text-sm transition-all hover:shadow-lg hover:shadow-brand-500/30 hover:-translate-y-0.5"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={15} />
              Download APK
            </a>
            <a
              href="#"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-heading font-semibold px-5 py-2.5 rounded-full text-sm transition-all hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M3.18 23.76c.33.18.7.24 1.06.18L15.38 12 4.24.06C3.88 0 3.51.06 3.18.24 2.48.64 2 1.38 2 2.22v19.56c0 .84.48 1.58 1.18 1.98zM16.54 13.12l2.9 2.9-8.54 4.86 5.64-7.76zm2.78-5.14L16.54 10.9l-5.64-7.76 8.42 4.84zm2.24.18a2.02 2.02 0 0 1 0 3.68L18.9 13l-2.9-2.88 2.9-2.88 2.66 1.92z"/></svg>
              Google Play
            </a>
            <a
              href="#"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-heading font-semibold px-5 py-2.5 rounded-full text-sm transition-all hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </a>
          </div>

          <p className="font-body text-xs">
            © {new Date().getFullYear()} GoEvent. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
