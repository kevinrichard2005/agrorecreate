import { motion } from 'framer-motion';
import { ChevronRight, Play, Users, MapPin, Award, ArrowDown } from 'lucide-react';

const floatingStats = [
  { icon: Users, value: '12,400+', label: 'Active Farmers', color: '#2D5A27' },
  { icon: MapPin, value: '340+', label: 'Villages Reached', color: '#1B4B60' },
  { icon: Award, value: '₹2.4Cr', label: 'Revenue Generated', color: '#C8963E' },
];

const scrollToSection = (id) => {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Background layers */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, #0f1f0f 0%, #1a3a18 30%, #0f2d3a 70%, #0a1a22 100%)',
        zIndex: 0,
      }} />

      {/* Animated orbs */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden', pointerEvents: 'none',
      }}>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: '-10%', left: '20%',
            width: '600px', height: '600px',
            background: 'radial-gradient(circle, rgba(45,90,39,0.35) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{
            position: 'absolute', bottom: '-5%', right: '10%',
            width: '500px', height: '500px',
            background: 'radial-gradient(circle, rgba(27,75,96,0.4) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          style={{
            position: 'absolute', top: '40%', left: '-5%',
            width: '400px', height: '400px',
            background: 'radial-gradient(circle, rgba(200,150,62,0.2) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
      </div>

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Main content */}
      <div className="container" style={{
        position: 'relative', zIndex: 2,
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        paddingTop: '120px',
        paddingBottom: '60px',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center', width: '100%' }}>
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="section-tag" style={{
                background: 'rgba(45, 90, 39, 0.25)',
                color: '#86efac',
                borderColor: 'rgba(134, 239, 172, 0.3)',
                marginBottom: '24px',
              }}>
                🌾 &nbsp; Empowering Agricultural Communities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
                color: 'white',
                lineHeight: 1.1,
                marginBottom: '24px',
              }}
            >
              From{' '}
              <span style={{
                background: 'linear-gradient(135deg, #86efac, #4ade80, #2D5A27)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Fields</span>
              {' '}&amp;{' '}
              <span style={{
                background: 'linear-gradient(135deg, #7dd3fc, #38bdf8, #1B4B60)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Seas</span>
              <br />
              to{' '}
              <span style={{ color: 'rgba(255,255,255,0.9)' }}>Fair Markets</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                color: 'rgba(255,255,255,0.65)',
                lineHeight: 1.8,
                marginBottom: '40px',
                maxWidth: '520px',
              }}
            >
              AgroLink NGO directly connects farmers and fisherfolk to buyers, cooperatives, and fair-trade markets — eliminating middlemen and ensuring every harvest earns its true worth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
            >
              <button
                className="btn-primary"
                onClick={() => scrollToSection('#contact')}
                id="hero-join-btn"
              >
                Join Our Network <ChevronRight size={16} />
              </button>
              <button
                className="btn-secondary"
                onClick={() => scrollToSection('#services')}
                id="hero-services-btn"
              >
                <Play size={15} /> How It Works
              </button>
            </motion.div>

            {/* Floating stat pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              style={{ display: 'flex', gap: '12px', marginTop: '48px', flexWrap: 'wrap' }}
            >
              {floatingStats.map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 16px',
                    background: 'rgba(255,255,255,0.07)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '12px',
                    cursor: 'default',
                  }}
                >
                  <div style={{
                    width: 32, height: 32,
                    borderRadius: '8px',
                    background: `${stat.color}33`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <stat.icon size={16} color={stat.color === '#2D5A27' ? '#86efac' : stat.color === '#1B4B60' ? '#7dd3fc' : '#fbbf24'} />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'white' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual card stack */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '480px' }}
          >
            {/* Main card */}
            <motion.div
              className="animate-float"
              style={{
                position: 'relative',
                width: '340px',
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '24px',
                padding: '32px',
                boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🌾</div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.3rem', color: 'white', marginBottom: '8px' }}>
                Farmer Profile
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>
                Rajan Kumar • Rice Farmer, Punjab
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                {[
                  { label: 'This Season Yield', value: '4.2 tonnes' },
                  { label: 'Market Price', value: '₹42/kg (+2.3%)' },
                  { label: 'Buyers Matched', value: '3 direct buyers' },
                ].map((row) => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>{row.label}</span>
                    <span style={{ fontSize: '0.85rem', color: 'white', fontWeight: 600, fontFamily: 'Outfit, sans-serif' }}>{row.value}</span>
                  </div>
                ))}
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'rgba(45,90,39,0.3)', borderRadius: '10px', padding: '10px 14px',
                border: '1px solid rgba(45,90,39,0.4)',
              }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80' }} />
                <span style={{ fontSize: '0.8rem', color: '#86efac', fontWeight: 600, fontFamily: 'Outfit, sans-serif' }}>
                  Connected to AgroLink Market
                </span>
              </div>
            </motion.div>

            {/* Floating badge — Fish */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              style={{
                position: 'absolute', top: '30px', right: '-20px',
                background: 'linear-gradient(135deg, #1B4B60, #2a6a85)',
                padding: '12px 18px', borderRadius: '14px',
                boxShadow: '0 12px 40px rgba(27,75,96,0.5)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <div style={{ fontSize: '1.4rem', marginBottom: '2px' }}>🐟</div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: 'white' }}>520+</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)' }}>Fishers</div>
            </motion.div>

            {/* Floating badge — Revenue */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              style={{
                position: 'absolute', bottom: '40px', left: '-24px',
                background: 'linear-gradient(135deg, #92400e, #C8963E)',
                padding: '12px 18px', borderRadius: '14px',
                boxShadow: '0 12px 40px rgba(200,150,62,0.4)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: 'white' }}>₹2.4Cr</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)' }}>Revenue '24–25</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{
          position: 'relative', zIndex: 2,
          display: 'flex', justifyContent: 'center',
          paddingBottom: '32px',
        }}
      >
        <motion.button
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          onClick={() => scrollToSection('#services')}
          aria-label="Scroll to services"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '50%', width: 44, height: 44,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'rgba(255,255,255,0.6)',
          }}
        >
          <ArrowDown size={18} />
        </motion.button>
      </motion.div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 900px) {
          #home .container > div {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
