import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-navy-800 to-navy-900 dark:from-navy-800/80 dark:to-black/60 p-12 md:p-16 text-center">
          {/* Decorative blobs */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(249,115,22,0.1)_0%,_transparent_70%)]" />

          <div className="relative z-10">
            <span className="inline-block bg-brand-500/20 border border-brand-500/30 text-brand-400 font-heading font-semibold text-sm px-4 py-1.5 rounded-full mb-6">
              Start Today — It's Free
            </span>
            <h2 className="font-display text-5xl sm:text-7xl text-white leading-none mb-6">
              READY TO HOST
              <br />
              <span className="text-brand-400">SOMETHING EPIC?</span>
            </h2>
            <p className="font-body text-lg text-white/60 max-w-xl mx-auto mb-10">
              Join over 10,000 event organizers who trust GoEvent to bring their events to life.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="btn-primary flex items-center gap-2 text-base px-8 py-4">
                Create Free Account
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://expo.dev/accounts/kaushal21092003/projects/GoEventApp/builds/37097698-6016-4950-a5b8-d36a6bc0d6c2"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-heading font-semibold px-8 py-4 rounded-full transition-all hover:-translate-y-0.5 text-base"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={18} />
                Download APK
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
