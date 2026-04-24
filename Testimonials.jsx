import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajan Kumar',
    role: 'Rice Farmer',
    location: 'Ludhiana, Punjab',
    emoji: '👨‍🌾',
    stars: 5,
    quote: 'Before AgroLink, I was selling at ₹28/kg to the local mandi. Now I get ₹42/kg from direct buyers arranged through the platform. My family\'s income has doubled in two seasons.',
    crop: 'Rice • 12 acres',
    color: '#2D5A27',
  },
  {
    name: 'Meena Devi',
    role: 'Vegetable Farmer',
    location: 'Nashik, Maharashtra',
    emoji: '👩‍🌾',
    stars: 5,
    quote: 'The market price alerts saved me from selling tomatoes at rock-bottom prices during a glut. The team advised me to cold store for 3 weeks and I sold at triple the mandi price.',
    crop: 'Tomatoes, Onions • 5 acres',
    color: '#C8963E',
  },
  {
    name: 'Suresh Pillai',
    role: 'Coastal Fisher',
    location: 'Vizhinjam, Kerala',
    emoji: '🧑‍✈️',
    stars: 5,
    quote: 'AgroLink connected our fishing collective to an export unit in Kochi. We now earn 60% more per kg of Pomfret compared to the harbor middlemen. It changed our lives completely.',
    crop: 'Pomfret, Tuna, Prawns',
    color: '#1B4B60',
  },
  {
    name: 'Fatima Bai',
    role: 'Organic Farmer',
    location: 'Bhopal, Madhya Pradesh',
    emoji: '👩‍🌾',
    stars: 5,
    quote: 'Getting organic certification felt impossible alone. AgroLink guided me through every step and connected me to premium buyers in Delhi who pay a 40% organic premium. Incredible support.',
    crop: 'Wheat, Pulses • 8 acres',
    color: '#2D5A27',
  },
  {
    name: 'Arjun Das',
    role: 'Freshwater Fisher',
    location: 'Barpeta, Assam',
    emoji: '👨‍✈️',
    stars: 4,
    quote: 'Our cooperative was formed with AgroLink\'s help. Now 40 families share cold storage and sell Rohu together, getting prices that no single fisher could negotiate alone.',
    crop: 'Rohu, Catfish, Prawn',
    color: '#1B4B60',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section
      id="testimonials"
      style={{ padding: '100px 0', background: '#f9faf7' }}
    >
      <div className="container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <span className="section-tag">Voices from the Field</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            color: '#1f2937',
            marginBottom: '16px',
          }}>
            Real People,{' '}
            <span className="text-gradient-nature">Real Change</span>
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.05rem', color: '#6b7280', maxWidth: '500px', margin: '0 auto' }}>
            Stories of transformation from our farming and fishing communities.
          </p>
        </motion.div>

        {/* Testimonial card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ maxWidth: '820px', margin: '0 auto', position: 'relative' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              style={{
                background: 'white',
                borderRadius: '28px',
                padding: 'clamp(28px, 5vw, 52px)',
                boxShadow: '0 12px 60px rgba(0,0,0,0.1)',
                border: '1px solid rgba(0,0,0,0.05)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Colored top accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '5px',
                background: `linear-gradient(90deg, ${t.color}, ${t.color}55)`,
              }} />

              {/* Quote icon */}
              <div style={{
                position: 'absolute', top: '28px', right: '32px',
                opacity: 0.06,
              }}>
                <Quote size={80} color={t.color} />
              </div>

              {/* Stars */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i < t.stars ? '#f59e0b' : 'none'}
                    color={i < t.stars ? '#f59e0b' : '#d1d5db'}
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote style={{
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                color: '#374151',
                lineHeight: 1.7,
                marginBottom: '32px',
                fontStyle: 'italic',
              }}>
                "{t.quote}"
              </blockquote>

              {/* Person */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: 56, height: 56,
                  background: `${t.color}18`,
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.8rem',
                  flexShrink: 0,
                }}>
                  {t.emoji}
                </div>
                <div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.05rem', color: '#1f2937' }}>
                    {t.name}
                  </div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', color: '#6b7280' }}>
                    {t.role} · {t.location}
                  </div>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center',
                    marginTop: '6px',
                    padding: '2px 10px',
                    background: `${t.color}14`,
                    color: t.color,
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    borderRadius: '999px',
                    fontFamily: 'Outfit, sans-serif',
                  }}>
                    {t.crop}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '32px' }}>
            <button
              id="testimonial-prev"
              onClick={prev}
              aria-label="Previous testimonial"
              style={{
                width: 44, height: 44, borderRadius: '50%',
                border: '2px solid rgba(45,90,39,0.2)',
                background: 'white',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#2D5A27',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#2D5A27'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#2D5A27'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#2D5A27'; e.currentTarget.style.borderColor = 'rgba(45,90,39,0.2)'; }}
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  style={{
                    width: i === current ? 24 : 8,
                    height: 8,
                    borderRadius: '999px',
                    background: i === current ? '#2D5A27' : 'rgba(45,90,39,0.25)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>

            <button
              id="testimonial-next"
              onClick={next}
              aria-label="Next testimonial"
              style={{
                width: 44, height: 44, borderRadius: '50%',
                border: '2px solid rgba(45,90,39,0.2)',
                background: 'white',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#2D5A27',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#2D5A27'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#2D5A27'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#2D5A27'; e.currentTarget.style.borderColor = 'rgba(45,90,39,0.2)'; }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
