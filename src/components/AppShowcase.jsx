import { Download } from 'lucide-react';

export default function AppShowcase() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block bg-brand-500/10 text-brand-600 dark:text-brand-400 font-heading font-semibold text-sm px-4 py-1.5 rounded-full mb-6">
              Mobile App
            </span>
            <h2 className="section-heading text-gray-900 dark:text-white mb-6">
              Your Events,
              <br />
              <span className="text-brand-500">Always in Your Pocket</span>
            </h2>
            <p className="font-body text-lg leading-relaxed mb-8" style={{ color: 'var(--color-muted)' }}>
              The GoEvent app lets you manage events on the go. Create events, sell tickets, 
              check in guests, and track your earnings — all from your smartphone.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                'Create events in under 2 minutes',
                'Real-time guest check-in with QR scanner',
                'Instant payment notifications',
                'Offline mode for venue check-ins',
              ].map(item => (
                <li key={item} className="flex items-center gap-3 font-body text-gray-700 dark:text-gray-300">
                  <span className="w-5 h-5 rounded-full bg-brand-500/15 flex items-center justify-center flex-shrink-0">
                    <span className="w-2 h-2 rounded-full bg-brand-500" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://expo.dev/accounts/kaushal21092003/projects/GoEventApp/builds/37097698-6016-4950-a5b8-d36a6bc0d6c2"
                className="btn-primary flex items-center gap-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={18} />
                Download APK
              </a>
              <a href="#" className="flex items-center gap-2 card px-6 py-3 hover:shadow-md transition-all">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-gray-700 dark:text-white"><path d="M3.18 23.76c.33.18.7.24 1.06.18L15.38 12 4.24.06C3.88 0 3.51.06 3.18.24 2.48.64 2 1.38 2 2.22v19.56c0 .84.48 1.58 1.18 1.98zM16.54 13.12l2.9 2.9-8.54 4.86 5.64-7.76zm2.78-5.14L16.54 10.9l-5.64-7.76 8.42 4.84zm2.24.18a2.02 2.02 0 0 1 0 3.68L18.9 13l-2.9-2.88 2.9-2.88 2.66 1.92z"/></svg>
                <span className="font-heading font-semibold text-sm text-gray-700 dark:text-white">Google Play</span>
              </a>
              <a href="#" className="flex items-center gap-2 card px-6 py-3 hover:shadow-md transition-all">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-gray-700 dark:text-white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                <span className="font-heading font-semibold text-sm text-gray-700 dark:text-white">App Store</span>
              </a>
            </div>
          </div>

          {/* Right — phone mockup */}
          <div className="relative flex justify-center">
            <div className="relative animate-float">
              {/* Glow behind phone */}
              <div className="absolute inset-0 bg-brand-500/20 blur-3xl rounded-full scale-150" />
              
              {/* Phone shell */}
              <div className="relative w-[260px] h-[530px] bg-gray-900 rounded-[44px] p-3 shadow-2xl border border-white/20">
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-gray-700 rounded-full z-10" />
                <div className="w-full h-full bg-gray-800 rounded-[36px] overflow-hidden">
                  {/* Simulated app screen */}
                  <div className="w-full h-full bg-gradient-to-b from-[#1a2744] to-[#0d1530] p-0 overflow-hidden">
                    {/* Header */}
                    <div className="bg-[#4a6cf7] p-4 pt-10 pb-12">
                      <p className="text-white/70 text-[10px] font-body">Create Event And Send</p>
                      <p className="text-white font-heading font-bold text-sm">Ticket With Just One Click.</p>
                      <div className="mt-3 bg-white rounded-xl px-3 py-1.5 inline-block">
                        <span className="text-[#4a6cf7] font-heading font-bold text-xs">Create Event</span>
                      </div>
                    </div>
                    {/* Categories */}
                    <div className="p-4 -mt-5">
                      <div className="bg-[#111d42] rounded-2xl p-3 shadow-lg">
                        <p className="text-white font-heading font-bold text-xs mb-3">Explore Categories</p>
                        <div className="flex gap-2">
                          {['All', 'Music', 'Sports', 'Food'].map((c, i) => (
                            <div key={c} className={`flex flex-col items-center gap-1 ${i === 0 ? 'opacity-100' : 'opacity-60'}`}>
                              <div className={`w-8 h-8 rounded-full ${i === 0 ? 'bg-[#4a6cf7]' : 'bg-[#1e3a5f]'} flex items-center justify-center`}>
                                <span className="text-white text-[8px]">{'⚡🎵🏆🍔'[i]}</span>
                              </div>
                              <span className="text-white text-[8px] font-body">{c}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Event card */}
                      <div className="mt-3 bg-[#111d42] rounded-2xl overflow-hidden shadow-lg">
                        <div className="h-20 bg-gradient-to-r from-orange-500 to-pink-600 relative">
                          <span className="absolute top-2 right-2 bg-[#4a6cf7] text-white text-[8px] font-heading font-bold px-2 py-0.5 rounded-lg">₹699</span>
                        </div>
                        <div className="p-2">
                          <p className="text-white font-heading font-bold text-[10px]">Summer Pool Party</p>
                          <p className="text-white/50 text-[8px] font-body">Delhi Resort Pool • Jun 2</p>
                        </div>
                      </div>
                    </div>
                    {/* Bottom nav */}
                    <div className="absolute bottom-0 inset-x-0 bg-[#0d1530] border-t border-white/10 flex items-center justify-around py-3 px-4">
                      {['🏠', '📅', '🏪', '👤'].map((icon, i) => (
                        <div key={i} className={`flex flex-col items-center gap-0.5 ${i === 0 ? 'opacity-100' : 'opacity-40'}`}>
                          <span className="text-sm">{icon}</span>
                          <span className={`w-1 h-1 rounded-full ${i === 0 ? 'bg-[#4a6cf7]' : 'bg-transparent'}`} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -left-10 top-20 glass rounded-2xl px-4 py-3 shadow-xl">
                <p className="font-heading font-bold text-white text-xs">🎟️ Ticket Sold!</p>
                <p className="font-body text-white/60 text-[10px]">+₹699 Revenue</p>
              </div>
              <div className="absolute -right-6 bottom-24 glass rounded-2xl px-4 py-3 shadow-xl">
                <p className="font-heading font-bold text-white text-xs">✅ 48 Checked In</p>
                <p className="font-body text-white/60 text-[10px]">of 60 attendees</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
