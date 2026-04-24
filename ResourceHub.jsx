import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Video, FileText, Download, ExternalLink, Sprout, Fish, Scale } from 'lucide-react';

const resources = [
  {
    category: 'Farming',
    icon: Sprout,
    emoji: '🌾',
    color: '#2D5A27',
    bg: 'rgba(45,90,39,0.08)',
    items: [
      {
        type: 'Guide',
        typeIcon: BookOpen,
        title: 'PM Fasal Bima Yojana — How to Apply',
        desc: 'Step-by-step guide to enroll in India\'s flagship crop insurance scheme and file claims.',
        action: 'Read Guide',
      },
      {
        type: 'Video',
        typeIcon: Video,
        title: 'Organic Certification Process',
        desc: 'A 20-minute walkthrough of applying for NPOP organic certification for small farms.',
        action: 'Watch Now',
      },
      {
        type: 'PDF',
        typeIcon: Download,
        title: 'Sustainable Soil Management',
        desc: 'Best practices for maintaining soil health using organic compost and crop rotation.',
        action: 'Download PDF',
      },
    ],
  },
  {
    category: 'Fisheries',
    icon: Fish,
    emoji: '🐟',
    color: '#1B4B60',
    bg: 'rgba(27,75,96,0.08)',
    items: [
      {
        type: 'Guide',
        typeIcon: BookOpen,
        title: 'Pradhan Mantri Matsya Sampada Yojana',
        desc: 'Understand the ₹20,000 Cr fisheries scheme — eligibility, benefits, and registration.',
        action: 'Read Guide',
      },
      {
        type: 'PDF',
        typeIcon: FileText,
        title: 'Cold Storage for Fish — A Fisher\'s Handbook',
        desc: 'Practical guide to using shared cold storage facilities and transport partnerships.',
        action: 'Download PDF',
      },
      {
        type: 'Link',
        typeIcon: ExternalLink,
        title: 'Export Market Requirements for Fisheries',
        desc: 'Quality standards, documentation, and buyers for exporting seafood from Indian ports.',
        action: 'Explore',
      },
    ],
  },
  {
    category: 'Legal & Rights',
    icon: Scale,
    emoji: '⚖️',
    color: '#C8963E',
    bg: 'rgba(200,150,62,0.08)',
    items: [
      {
        type: 'Guide',
        typeIcon: BookOpen,
        title: 'Land Rights for Farmers — Know Your Rights',
        desc: 'A simple guide to land ownership, tenant farming protections, and dispute resolution.',
        action: 'Read Guide',
      },
      {
        type: 'PDF',
        typeIcon: Download,
        title: 'Agricultural Contract Law Template',
        desc: 'Fair contract templates for selling produce directly to buyers and processors.',
        action: 'Download Template',
      },
      {
        type: 'Link',
        typeIcon: ExternalLink,
        title: 'Legal Aid & Grievance Helpline',
        desc: 'Free legal support for farmers and fishers facing disputes, exploitation, or fraud.',
        action: 'Get Help',
      },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const colVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function ResourceHub() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="resources"
      style={{ padding: '100px 0', background: 'white' }}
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
          <span className="section-tag ocean">Resource Hub</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            color: '#1f2937',
            marginBottom: '16px',
          }}>
            Knowledge to{' '}
            <span style={{
              background: 'linear-gradient(135deg, #1B4B60, #2a6a85)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Empower You</span>
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.05rem', color: '#6b7280', maxWidth: '540px', margin: '0 auto', lineHeight: 1.8 }}>
            Free guides, videos, and resources on government schemes, legal rights, sustainable practices, and market access.
          </p>
        </motion.div>

        {/* Resource columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '28px',
          }}
        >
          {resources.map((cat, ci) => (
            <motion.div
              key={ci}
              variants={colVariants}
              style={{
                background: '#f9faf7',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1px solid rgba(0,0,0,0.06)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.05)',
              }}
            >
              {/* Category header */}
              <div style={{
                padding: '20px 24px',
                background: cat.bg,
                borderBottom: `1px solid ${cat.color}20`,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <div style={{
                  width: 42, height: 42,
                  background: `${cat.color}18`,
                  borderRadius: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.3rem',
                }}>
                  {cat.emoji}
                </div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: cat.color }}>
                  {cat.category}
                </div>
              </div>

              {/* Resource items */}
              <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {cat.items.map((item, ii) => (
                  <motion.div
                    key={ii}
                    whileHover={{ x: 4 }}
                    style={{
                      padding: '16px',
                      background: 'white',
                      borderRadius: '14px',
                      border: '1px solid rgba(0,0,0,0.05)',
                      cursor: 'pointer',
                      transition: 'box-shadow 0.2s ease',
                    }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = `0 4px 20px ${cat.color}18`}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                      <item.typeIcon size={12} color={cat.color} />
                      <span style={{
                        fontFamily: 'Outfit, sans-serif', fontWeight: 700,
                        fontSize: '0.68rem', color: cat.color,
                        letterSpacing: '0.08em', textTransform: 'uppercase',
                      }}>
                        {item.type}
                      </span>
                    </div>
                    <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: '#1f2937', marginBottom: '6px', lineHeight: 1.4 }}>
                      {item.title}
                    </div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: '#6b7280', lineHeight: 1.6, marginBottom: '10px' }}>
                      {item.desc}
                    </div>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: '4px',
                      fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.8rem',
                      color: cat.color,
                    }}>
                      {item.action} →
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
