import { Check, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    desc: 'Perfect for small personal events',
    features: ['Up to 3 events/month', '50 attendees per event', 'Basic analytics', 'Email support', 'QR code check-in'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '₹999',
    period: '/month',
    desc: 'For active event organizers',
    features: ['Unlimited events', '500 attendees per event', 'Advanced analytics', 'Priority support', 'Custom ticket design', 'Vendor management', 'Private events'],
    cta: 'Start Pro Trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For large-scale organizations',
    features: ['Unlimited everything', 'Dedicated account manager', 'White-label option', 'API access', 'Custom integrations', 'SLA guarantee'],
    cta: 'Contact Sales',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-brand-500/10 text-brand-600 dark:text-brand-400 font-heading font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Pricing
          </span>
          <h2 className="section-heading text-gray-900 dark:text-white mb-4">
            Simple, Transparent
            <br />
            <span className="text-brand-500">Pricing</span>
          </h2>
          <p className="font-body text-lg" style={{ color: 'var(--color-muted)' }}>
            No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-8 transition-all duration-300 ${
                plan.highlight
                  ? 'bg-gradient-to-b from-brand-500 to-brand-700 shadow-2xl shadow-brand-500/30 scale-[1.03] md:-mt-4 md:mb-0 text-white'
                  : 'card hover:shadow-xl'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-navy-900 font-heading font-bold text-xs px-4 py-1 rounded-full flex items-center gap-1">
                  <Zap size={11} /> Most Popular
                </div>
              )}

              <h3 className={`font-heading font-bold text-xl mb-1 ${plan.highlight ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {plan.name}
              </h3>
              <p className={`font-body text-sm mb-6 ${plan.highlight ? 'text-white/70' : ''}`} style={plan.highlight ? {} : { color: 'var(--color-muted)' }}>
                {plan.desc}
              </p>

              <div className="flex items-end gap-1 mb-8">
                <span className={`font-display text-5xl leading-none ${plan.highlight ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                  {plan.price}
                </span>
                <span className={`font-body text-sm mb-1 ${plan.highlight ? 'text-white/70' : ''}`} style={plan.highlight ? {} : { color: 'var(--color-muted)' }}>
                  {plan.period}
                </span>
              </div>

              <Link
                to="/signup"
                className={`block text-center w-full py-3 rounded-full font-heading font-semibold text-sm mb-8 transition-all duration-300 hover:-translate-y-0.5 ${
                  plan.highlight
                    ? 'bg-white text-brand-600 hover:bg-gray-100'
                    : 'btn-primary'
                }`}
              >
                {plan.cta}
              </Link>

              <ul className="space-y-3">
                {plan.features.map(f => (
                  <li key={f} className={`flex items-center gap-3 font-body text-sm ${plan.highlight ? 'text-white/90' : 'text-gray-700 dark:text-gray-300'}`}>
                    <Check size={15} className={plan.highlight ? 'text-white' : 'text-brand-500'} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
