import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, MapPin, TrendingUp, Handshake, Leaf, Fish } from 'lucide-react';

const stats = [
  { icon: Users, emoji: '👨‍🌾', value: 12400, suffix: '+', label: 'Farmers Enrolled', color: '#2D5A27', desc: 'across 11 Indian states' },
  { icon: Fish, emoji: '🐟', value: 520, suffix: '+', label: 'Fisher Families', color: '#1B4B60', desc: 'coastal & inland communities' },
  { icon: MapPin, emoji: '📍', value: 340, suffix: '+', label: 'Villages Reached', color: '#C8963E', desc: 'in rural & tribal areas' },
  { icon: TrendingUp, emoji: '📈', value: 42, suffix: '%', label: 'Income Increase', color: '#2D5A27', desc: 'avg. after joining AgroLink' },
  { icon: Handshake, emoji: '🤝', value: 1800, suffix: '+', label: 'Buyer Partners', color: '#1B4B60', desc: 'retailers, exporters, co-ops' },
  { icon: Leaf, emoji: '🌱', value: 2.4, suffix: 'Cr', prefix: '₹', label: 'Revenue Generated', color: '#C8963E', desc: 'in FY 2024–25' },
];

function useCountUp(target, isInView, duration = 2000) {
  const [count, setCount] = useState(0);
  const startTime = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!isInView) return;

    startTime.current = null;
    const step = (timestamp) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * target).toFixed(target % 1 !== 0 ? 1 : 0)));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isInView, target, duration]);

  return count;
}

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const count = useCountUp(stat.value, isInView, 2000 + index * 100);

  const displayValue = stat.value % 1 !== 0 ? count.toFixed(1) : Math.round(count).toLocaleString('en-IN');

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'backOut' }}
      whileHover={{ y: -4 }}
      style={{
        background: 'white',
        borderRadius: '20px',
        padding: '32px 24px',
        textAlign: 'center',
        boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
        border: '1px solid rgba(0,0,0,0.05)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'box-shadow 0.3s ease',
        cursor: 'default',
      }}
    >
      {/* Top accent bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
        background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)`,
      }} />

      <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{stat.emoji}</div>

      <div style={{
        fontFamily: 'Outfit, sans-serif',
        fontWeight: 900,
        fontSize: 'clamp(2rem, 4vw, 2.8rem)',
        color: stat.color,
        lineHeight: 1,
        marginBottom: '8px',
      }}>
        {stat.prefix || ''}{displayValue}{stat.suffix}
      </div>

      <div style={{
        fontFamily: 'Outfit, sans-serif',
        fontWeight: 700,
        fontSize: '1rem',
        color: '#1f2937',
        marginBottom: '6px',
      }}>
        {stat.label}
      </div>

      <div style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '0.8rem',
        color: '#9ca3af',
      }}>
        {stat.desc}
      </div>
    </motion.div>
  );
}

export default function StatsTracker() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="impact"
      style={{
        padding: '100px 0',
        background: 'linear-gradient(160deg, #1a3a18 0%, #0f2d3a 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
      }} />
      <motion.div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(45,90,39,0.2) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container" style={{ position: 'relative' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <span
            className="section-tag"
            style={{
              background: 'rgba(134,239,172,0.12)',
              color: '#86efac',
              borderColor: 'rgba(134,239,172,0.25)',
            }}
          >
            Our Impact
          </span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            color: 'white',
            marginBottom: '16px',
          }}>
            Numbers That Tell a{' '}
            <span style={{
              background: 'linear-gradient(135deg, #86efac, #4ade80)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Real Story</span>
          </h2>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '1.05rem',
            color: 'rgba(255,255,255,0.6)',
            maxWidth: '520px',
            margin: '0 auto',
          }}>
            Every metric is a life improved, a family fed, a community empowered.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '24px',
        }}>
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
