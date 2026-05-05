import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 50000, suffix: '+', label: 'Events Created', prefix: '' },
  { value: 2, suffix: 'M+', label: 'Tickets Sold', prefix: '' },
  { value: 120, suffix: '+', label: 'Countries', prefix: '' },
  { value: 4.9, suffix: '/5', label: 'App Rating', prefix: '' },
];

function Counter({ value, suffix, prefix }) {
  const [count, setCount] = useState(0);
  const ref = useRef();
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const isDecimal = !Number.isInteger(value);
        const duration = 1800;
        const steps = 60;
        const increment = value / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= value) { setCount(value); clearInterval(timer); }
          else setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
        }, duration / steps);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  const display = value >= 1000 ? (count >= 1000 ? (count / 1000).toFixed(0) + 'K' : count) : count;

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-20 bg-navy-900 dark:bg-black/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-5xl sm:text-6xl text-brand-400 mb-2 leading-none">
                <Counter {...s} />
              </div>
              <div className="font-body text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
