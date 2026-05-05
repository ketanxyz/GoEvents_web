import { Link } from 'react-router-dom';
import { Download, ArrowRight, PlayCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Video background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1600&q=80"
      >
        {/* Fallback: free concert videos from Pexels/Pixabay CDNs */}
        <source src="https://cdn.pixabay.com/video/2016/10/16/5527-186849440_large.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 video-overlay" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/60 via-transparent to-transparent" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-blue-500/15 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '1.5s' }} />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-6 text-white/80 text-sm font-body">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Event Management Re-imagined
        </div>

        <h1 className="font-display text-6xl sm:text-8xl md:text-[110px] text-white leading-none tracking-wide mb-4 drop-shadow-2xl">
          MAKE EVERY
          <br />
          <span className="text-brand-400">EVENT</span> EPIC
        </h1>

        <p className="font-body text-lg sm:text-xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed">
          Create unforgettable experiences, sell tickets in seconds, and bring your audience together — all in one powerful platform.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Link to="/signup" className="btn-primary flex items-center gap-2 text-base px-8 py-3.5">
            Get Started Free
            <ArrowRight size={18} />
          </Link>
          <a
            href="https://expo.dev/accounts/kaushal21092003/projects/GoEventApp/builds/37097698-6016-4950-a5b8-d36a6bc0d6c2"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-heading font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 text-base"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download size={18} />
            Download APK
          </a>
        </div>

        {/* App store links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-white/50 text-xs font-body">
          <span>Also available on</span>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-3 py-1.5 text-white/70 hover:text-white transition-all text-xs"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M3.18 23.76c.33.18.7.24 1.06.18L15.38 12 4.24.06C3.88 0 3.51.06 3.18.24 2.48.64 2 1.38 2 2.22v19.56c0 .84.48 1.58 1.18 1.98zM16.54 13.12l2.9 2.9-8.54 4.86 5.64-7.76zm2.78-5.14L16.54 10.9l-5.64-7.76 8.42 4.84zm2.24.18a2.02 2.02 0 0 1 0 3.68L18.9 13l-2.9-2.88 2.9-2.88 2.66 1.92z"/></svg>
              Google Play
            </a>
            <a
              href="#"
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-3 py-1.5 text-white/70 hover:text-white transition-all text-xs"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs font-body animate-bounce">
        <span>Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
