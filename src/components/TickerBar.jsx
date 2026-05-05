const items = [
  '🎵 50,000+ Events Created',
  '🎟️ 2M+ Tickets Sold',
  '🌍 120+ Countries',
  '⭐ 4.9 App Rating',
  '🚀 One-Click Ticketing',
  '🎉 Trusted by Top Organizers',
  '📱 Available on Android & iOS',
];

export default function TickerBar() {
  const repeated = [...items, ...items];
  return (
    <div className="bg-brand-500 overflow-hidden py-3 relative z-10">
      <div className="flex ticker-tape whitespace-nowrap gap-12">
        {repeated.map((item, i) => (
          <span key={i} className="font-heading font-semibold text-sm text-white flex-shrink-0">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
