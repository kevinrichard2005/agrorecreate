import { motion } from 'framer-motion';
import { Wheat, Fish, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const tickerItems = [
  { label: 'Rice (Fine)', price: '₹42/kg', change: '+2.3%', trend: 'up' },
  { label: 'Wheat', price: '₹28/kg', change: '+1.1%', trend: 'up' },
  { label: 'Tomato', price: '₹18/kg', change: '-4.5%', trend: 'down' },
  { label: 'Onion', price: '₹25/kg', change: '+0.8%', trend: 'up' },
  { label: 'Pomfret', price: '₹320/kg', change: '+5.2%', trend: 'up' },
  { label: 'Rohu Fish', price: '₹145/kg', change: '-1.3%', trend: 'down' },
  { label: 'Hilsa', price: '₹520/kg', change: '+8.1%', trend: 'up' },
  { label: 'Potato', price: '₹17/kg', change: '0.0%', trend: 'flat' },
  { label: 'Maize', price: '₹22/kg', change: '+3.6%', trend: 'up' },
  { label: 'Catfish', price: '₹180/kg', change: '-2.4%', trend: 'down' },
  { label: 'Soybean', price: '₹55/kg', change: '+1.9%', trend: 'up' },
  { label: 'Prawn (Tiger)', price: '₹680/kg', change: '+4.7%', trend: 'up' },
];

function TickerItem({ item }) {
  const Icon = item.trend === 'up' ? TrendingUp : item.trend === 'down' ? TrendingDown : Minus;
  const color = item.trend === 'up' ? '#4ade80' : item.trend === 'down' ? '#f87171' : '#94a3b8';

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      padding: '0 32px',
      borderRight: '1px solid rgba(255,255,255,0.15)',
      whiteSpace: 'nowrap',
      flexShrink: 0,
    }}>
      <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)' }}>
        {item.label}
      </span>
      <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: 'white' }}>
        {item.price}
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color, fontWeight: 600, fontSize: '0.8rem' }}>
        <Icon size={13} />
        {item.change}
      </span>
    </div>
  );
}

export default function MarketTicker() {
  const doubled = [...tickerItems, ...tickerItems];

  return (
    <div
      id="market"
      style={{
        background: 'rgba(15, 25, 15, 0.92)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Header row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 24px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(45, 90, 39, 0.4)',
          padding: '4px 12px',
          borderRadius: '999px',
          border: '1px solid rgba(45, 90, 39, 0.5)',
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', animation: 'pulse-glow 2s infinite' }} />
          <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.7rem', color: '#4ade80', letterSpacing: '0.1em' }}>
            LIVE MARKET
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Wheat size={13} color="rgba(255,255,255,0.4)" />
          <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter, sans-serif' }}>Farm & Fishery Prices</span>
          <Fish size={13} color="rgba(255,255,255,0.4)" />
        </div>
      </div>

      {/* Scrolling ticker */}
      <div style={{ padding: '12px 0', overflow: 'hidden' }}>
        <motion.div
          style={{ display: 'inline-flex', willChange: 'transform' }}
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 28,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          {doubled.map((item, i) => (
            <TickerItem key={i} item={item} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
