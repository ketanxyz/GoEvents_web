import { useEffect, useRef } from 'react';
import { Ticket, Users, BarChart3, Globe, Bell, Zap, MapPin, Shield } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'One-Click Ticketing',
    desc: 'Create and distribute tickets in seconds. Share via link, QR code, or email automatically.',
    color: 'from-orange-500 to-yellow-500',
  },
  {
    icon: Users,
    title: 'Smart Guest Management',
    desc: 'Manage attendees effortlessly with check-in tools, invite controls, and real-time headcounts.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BarChart3,
    title: 'Live Analytics',
    desc: 'Track ticket sales, attendance trends, and revenue in real-time dashboards.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    desc: 'Available in 120+ countries with multi-currency support and local payment gateways.',
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    desc: 'Automated reminders to attendees, waitlist alerts, and post-event follow-ups.',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: MapPin,
    title: 'Venue Discovery',
    desc: 'Find and book the perfect venues nearby. Browse events happening around you.',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Ticket,
    title: 'Custom Ticket Design',
    desc: 'Brand your tickets with logos, colors, and custom fields that match your event.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    desc: 'End-to-end encrypted transactions with support for UPI, cards, and wallets.',
    color: 'from-slate-500 to-gray-600',
  },
];

function FeatureCard({ icon: Icon, title, desc, color, delay }) {
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add('aos-animate'); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="aos-init card p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={22} className="text-white" />
      </div>
      <h3 className="font-heading font-bold text-lg mb-2 text-gray-900 dark:text-white">{title}</h3>
      <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{desc}</p>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="inline-block bg-brand-500/10 text-brand-600 dark:text-brand-400 font-heading font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
          Everything You Need
        </span>
        <h2 className="section-heading text-gray-900 dark:text-white mb-4">
          Built for Every Kind
          <br />
          <span className="text-brand-500">of Event</span>
        </h2>
        <p className="font-body text-lg max-w-xl mx-auto" style={{ color: 'var(--color-muted)' }}>
          From intimate gatherings to mega concerts — GoEvent gives you the power to run it all without breaking a sweat.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, i) => (
          <FeatureCard key={f.title} {...f} delay={i * 60} />
        ))}
      </div>
    </section>
  );
}
