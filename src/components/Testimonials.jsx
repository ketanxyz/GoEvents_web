const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Wedding Planner, Delhi',
    avatar: 'PS',
    rating: 5,
    text: 'GoEvent transformed how I manage weddings. Ticket sharing with families is seamless and the check-in feature saves hours on the day.',
  },
  {
    name: 'Rahul Mehta',
    role: 'Music Festival Organizer',
    avatar: 'RM',
    rating: 5,
    text: 'We sold 2,000 tickets in under an hour for our last event. The real-time analytics kept me updated throughout the entire festival.',
  },
  {
    name: 'Anjali Verma',
    role: 'Corporate Events Manager',
    avatar: 'AV',
    rating: 5,
    text: 'The vendor management feature alone is worth it. Managing catering, AV teams and security from one app is a game changer.',
  },
  {
    name: 'Karan Singh',
    role: 'Sports Event Coordinator',
    avatar: 'KS',
    rating: 5,
    text: 'GoEvent\'s private event feature let us control exactly who attends our exclusive tournaments. Super clean UI too!',
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-yellow-400 text-sm">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-500/5 to-transparent dark:via-brand-500/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-16">
          <span className="inline-block bg-brand-500/10 text-brand-600 dark:text-brand-400 font-heading font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Loved by Organizers
          </span>
          <h2 className="section-heading text-gray-900 dark:text-white mb-4">
            Trusted by
            <br />
            <span className="text-brand-500">10,000+ Organizers</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="card p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <Stars count={t.rating} />
              <p className="font-body text-sm leading-relaxed mb-6 italic" style={{ color: 'var(--color-muted)' }}>
                "{t.text}"
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center font-heading font-bold text-white text-sm flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-gray-900 dark:text-white">{t.name}</p>
                  <p className="font-body text-xs" style={{ color: 'var(--color-muted)' }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
