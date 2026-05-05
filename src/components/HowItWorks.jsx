import { useEffect, useRef } from 'react';
import { UserPlus, CalendarPlus, Send, Star } from 'lucide-react';

const steps = [
  { icon: UserPlus, num: '01', title: 'Create Your Account', desc: 'Sign up in seconds with your email and get instant access to all features.' },
  { icon: CalendarPlus, num: '02', title: 'Create Your Event', desc: 'Fill in event details, set your ticket price, upload a cover image and publish.' },
  { icon: Send, num: '03', title: 'Share & Sell Tickets', desc: 'Share your event link or QR code. Tickets are sold and delivered automatically.' },
  { icon: Star, num: '04', title: 'Host & Celebrate', desc: 'Check in guests with our app, track attendance live, and collect payments seamlessly.' },
];

function Step({ icon: Icon, num, title, desc, isLast, delay }) {
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add('aos-animate'); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="aos-init flex flex-col items-center text-center relative" style={{ transitionDelay: `${delay}ms` }}>
      {/* Number badge */}
      <div className="relative z-10 mb-5">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/30">
          <Icon size={28} className="text-white" />
        </div>
        <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-navy-800 dark:bg-white/10 border-2 border-brand-500 flex items-center justify-center font-display text-brand-500 text-xs leading-none">
          {num}
        </span>
      </div>

      {/* Connector line */}
      {!isLast && (
        <div className="hidden lg:block absolute top-10 left-1/2 translate-x-[40px] w-[calc(100%-80px)] h-px bg-gradient-to-r from-brand-500/50 to-transparent border-t-2 border-dashed border-brand-500/30" />
      )}

      <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="font-body text-sm leading-relaxed max-w-xs" style={{ color: 'var(--color-muted)' }}>{desc}</p>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 via-transparent to-blue-500/5 dark:from-brand-500/10 dark:to-blue-500/10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-brand-500/10 text-brand-600 dark:text-brand-400 font-heading font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            How It Works
          </span>
          <h2 className="section-heading text-gray-900 dark:text-white mb-4">
            From Idea to Sold-Out
            <br />
            <span className="text-brand-500">in 4 Simple Steps</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {steps.map((s, i) => (
            <Step key={s.title} {...s} isLast={i === steps.length - 1} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
