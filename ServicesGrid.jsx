import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Store, Truck, BookOpen, Users, BarChart3, ShieldCheck, Leaf, Anchor
} from 'lucide-react';

const services = [
  {
    icon: Store,
    emoji: '🏪',
    title: 'Farm-to-Market Linkage',
    description: 'Direct connections to buyers, retailers, and cooperatives. We eliminate intermediaries so farmers receive a fair portion of the end price.',
    color: '#2D5A27',
    lightColor: 'rgba(45,90,39,0.12)',
    tag: 'Farmers',
    featured: true,
  },
  {
    icon: Anchor,
    emoji: '⚓',
    title: 'Fisheries Market Access',
    description: 'Linking fisherfolk with coastal market hubs, export networks, and processing units for stable, reliable income all year round.',
    color: '#1B4B60',
    lightColor: 'rgba(27,75,96,0.12)',
    tag: 'Fishers',
    featured: false,
  },
  {
    icon: Truck,
    emoji: '🚛',
    title: 'Cold Chain Logistics',
    description: 'Connecting producers to refrigerated transport and storage networks to minimize post-harvest losses and preserve product quality.',
    color: '#C8963E',
    lightColor: 'rgba(200,150,62,0.12)',
    tag: 'Logistics',
    featured: false,
  },
  {
    icon: BarChart3,
    emoji: '📊',
    title: 'Real-Time Price Data',
    description: 'Live market price feeds for 200+ crops and fish varieties, empowering producers to negotiate from knowledge and choose the best markets.',
    color: '#2D5A27',
    lightColor: 'rgba(45,90,39,0.12)',
    tag: 'Market Intel',
    featured: false,
  },
  {
    icon: BookOpen,
    emoji: '📚',
    title: 'Agri Training & Resources',
    description: 'Free educational content on sustainable practices, government schemes, crop insurance, and modern techniques for small-scale farmers.',
    color: '#1B4B60',
    lightColor: 'rgba(27,75,96,0.12)',
    tag: 'Education',
    featured: false,
  },
  {
    icon: Users,
    emoji: '🤝',
    title: 'Cooperative Formation',
    description: 'Helping farming and fishing communities form registered cooperatives to access bulk pricing, collective bargaining, and government support.',
    color: '#C8963E',
    lightColor: 'rgba(200,150,62,0.12)',
    tag: 'Community',
    featured: false,
  },
  {
    icon: ShieldCheck,
    emoji: '🛡️',
    title: 'Legal & Insurance Aid',
    description: 'Guidance on PM Fasal Bima Yojana and other government insurance schemes, plus legal support for land rights and contract disputes.',
    color: '#2D5A27',
    lightColor: 'rgba(45,90,39,0.12)',
    tag: 'Protection',
    featured: false,
  },
  {
    icon: Leaf,
    emoji: '🌱',
    title: 'Sustainable Farming',
    description: 'Promoting organic certification, regenerative agriculture, and eco-friendly fishing practices that protect natural resources for future generations.',
    color: '#1B4B60',
    lightColor: 'rgba(27,75,96,0.12)',
    tag: 'Sustainability',
    featured: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function ServiceCard({ service }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, boxShadow: `0 24px 60px ${service.color}22` }}
      style={{
        background: 'white',
        borderRadius: '20px',
        padding: '28px',
        border: '1px solid rgba(0,0,0,0.06)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
        transition: 'box-shadow 0.3s ease',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '120px', height: '120px',
        background: `radial-gradient(circle, ${service.lightColor} 0%, transparent 70%)`,
        borderRadius: '50%',
        transform: 'translate(30%, -30%)',
      }} />

      {/* Tag */}
      <div style={{
        display: 'inline-block',
        padding: '3px 10px',
        background: service.lightColor,
        color: service.color,
        fontSize: '0.7rem',
        fontWeight: 700,
        letterSpacing: '0.08em',
        borderRadius: '999px',
        marginBottom: '16px',
        fontFamily: 'Outfit, sans-serif',
        textTransform: 'uppercase',
      }}>
        {service.tag}
      </div>

      {/* Icon */}
      <div style={{
        width: 52, height: 52,
        background: service.lightColor,
        borderRadius: '14px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '16px',
        fontSize: '1.5rem',
      }}>
        {service.emoji}
      </div>

      <h3 style={{
        fontFamily: 'Outfit, sans-serif',
        fontWeight: 700,
        fontSize: '1.05rem',
        color: '#1f2937',
        marginBottom: '10px',
      }}>
        {service.title}
      </h3>

      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '0.875rem',
        color: '#6b7280',
        lineHeight: 1.7,
      }}>
        {service.description}
      </p>
    </motion.div>
  );
}

export default function ServicesGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" style={{ padding: '100px 0', background: '#f9faf7' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <span className="section-tag">Our Services</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            color: '#1f2937',
            marginBottom: '16px',
          }}>
            Everything a Producer Needs to{' '}
            <span className="text-gradient-nature">Thrive</span>
          </h2>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '1.05rem',
            color: '#6b7280',
            maxWidth: '580px',
            margin: '0 auto',
            lineHeight: 1.8,
          }}>
            From market connections and logistics to education and legal support — AgroLink is a complete ecosystem for India's farming and fishing communities.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
