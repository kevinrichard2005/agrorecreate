import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, User, Mail, Phone, MapPin, MessageSquare, ChevronDown, CheckCircle2 } from 'lucide-react';

const roles = ['Farmer', 'Fisher', 'Cooperative / FPO', 'Buyer / Retailer', 'NGO Partner', 'Volunteer', 'Other'];

export default function ContactForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({ name: '', email: '', phone: '', location: '', role: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!form.role) e.role = 'Please select your role';
    if (!form.message.trim() || form.message.length < 20) e.message = 'At least 20 characters';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1500);
  };

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const inputStyle = (hasError) => ({
    width: '100%',
    padding: '14px 16px 14px 44px',
    background: hasError ? '#fef2f2' : '#f9faf7',
    border: `1.5px solid ${hasError ? '#fca5a5' : 'rgba(0,0,0,0.1)'}`,
    borderRadius: '12px',
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.925rem',
    color: '#1f2937',
    outline: 'none',
    transition: 'all 0.25s ease',
    boxSizing: 'border-box',
  });

  if (submitted) {
    return (
      <section id="contact" style={{ padding: '100px 0', background: '#f9faf7' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'backOut' }}
            style={{
              background: 'white', borderRadius: '28px', padding: '60px 40px',
              textAlign: 'center', maxWidth: '500px', width: '100%',
              boxShadow: '0 12px 60px rgba(0,0,0,0.1)',
            }}
          >
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🎉</div>
            <CheckCircle2 size={48} color="#2D5A27" style={{ marginBottom: '16px' }} />
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: '#1f2937', marginBottom: '12px' }}>
              Welcome to AgroLink!
            </h3>
            <p style={{ fontFamily: 'Inter, sans-serif', color: '#6b7280', lineHeight: 1.8, marginBottom: '28px' }}>
              We've received your message. Our team will reach out within 48 hours to connect you with the right resources.
            </p>
            <button
              className="btn-primary"
              onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', location: '', role: '', message: '' }); }}
              style={{ margin: '0 auto' }}
            >
              Send Another Message
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" style={{ padding: '100px 0', background: '#f9faf7' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '64px', alignItems: 'start' }}>

          {/* Left panel */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag">Get Involved</span>
            <h2 style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 800,
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', color: '#1f2937', marginBottom: '16px',
            }}>
              Join the{' '}
              <span className="text-gradient-nature">AgroLink</span>
              {' '}Network
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: '#6b7280', lineHeight: 1.8, marginBottom: '40px' }}>
              Whether you're a farmer seeking market access, a buyer looking for quality produce, or an organization wanting to partner — we'd love to hear from you.
            </p>

            {/* Info cards */}
            {[
              { emoji: '📞', label: 'Helpline', value: '1800-XXX-XXXX (Toll Free)', color: '#2D5A27' },
              { emoji: '📧', label: 'Email', value: 'support@agrolink.org.in', color: '#1B4B60' },
              { emoji: '🕐', label: 'Office Hours', value: 'Mon–Sat, 8am – 7pm IST', color: '#C8963E' },
            ].map((info, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                padding: '16px', borderRadius: '14px',
                background: 'white', border: '1px solid rgba(0,0,0,0.06)',
                marginBottom: '12px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '12px',
                  background: `${info.color}14`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', flexShrink: 0,
                }}>
                  {info.emoji}
                </div>
                <div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.8rem', color: info.color, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{info.label}</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#374151' }}>{info.value}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right: Form */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact and registration form"
            style={{
              background: 'white', borderRadius: '28px',
              padding: 'clamp(24px, 4vw, 40px)',
              boxShadow: '0 12px 60px rgba(0,0,0,0.08)',
              border: '1px solid rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              {/* Name */}
              <div style={{ position: 'relative' }}>
                <label htmlFor="contact-name" style={{ display: 'block', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.8rem', color: '#374151', marginBottom: '6px' }}>
                  Full Name *
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={e => handleChange('name', e.target.value)}
                    style={inputStyle(errors.name)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-err' : undefined}
                    onFocus={e => { e.target.style.borderColor = '#2D5A27'; e.target.style.boxShadow = '0 0 0 3px rgba(45,90,39,0.1)'; }}
                    onBlur={e => { e.target.style.borderColor = errors.name ? '#fca5a5' : 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
                {errors.name && <span id="name-err" role="alert" style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>{errors.name}</span>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="contact-email" style={{ display: 'block', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.8rem', color: '#374151', marginBottom: '6px' }}>
                  Email Address *
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    style={inputStyle(errors.email)}
                    aria-invalid={!!errors.email}
                    onFocus={e => { e.target.style.borderColor = '#2D5A27'; e.target.style.boxShadow = '0 0 0 3px rgba(45,90,39,0.1)'; }}
                    onBlur={e => { e.target.style.borderColor = errors.email ? '#fca5a5' : 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
                {errors.email && <span role="alert" style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>{errors.email}</span>}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              {/* Phone */}
              <div>
                <label htmlFor="contact-phone" style={{ display: 'block', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.8rem', color: '#374151', marginBottom: '6px' }}>
                  Phone Number
                </label>
                <div style={{ position: 'relative' }}>
                  <Phone size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={e => handleChange('phone', e.target.value)}
                    style={inputStyle(false)}
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label htmlFor="contact-location" style={{ display: 'block', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.8rem', color: '#374151', marginBottom: '6px' }}>
                  Location
                </label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                  <input
                    id="contact-location"
                    type="text"
                    placeholder="District, State"
                    value={form.location}
                    onChange={e => handleChange('location', e.target.value)}
                    style={inputStyle(false)}
                  />
                </div>
              </div>
            </div>

            {/* Role */}
            <div style={{ marginBottom: '16px' }}>
              <label htmlFor="contact-role" style={{ display: 'block', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.8rem', color: '#374151', marginBottom: '6px' }}>
                I am a *
              </label>
              <div style={{ position: 'relative' }}>
                <ChevronDown size={15} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} />
                <select
                  id="contact-role"
                  value={form.role}
                  onChange={e => handleChange('role', e.target.value)}
                  aria-invalid={!!errors.role}
                  style={{
                    ...inputStyle(errors.role),
                    paddingLeft: '16px',
                    appearance: 'none',
                    cursor: 'pointer',
                  }}
                  onFocus={e => { e.target.style.borderColor = '#2D5A27'; e.target.style.boxShadow = '0 0 0 3px rgba(45,90,39,0.1)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.role ? '#fca5a5' : 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none'; }}
                >
                  <option value="">Select your role...</option>
                  {roles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              {errors.role && <span role="alert" style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>{errors.role}</span>}
            </div>

            {/* Message */}
            <div style={{ marginBottom: '24px' }}>
              <label htmlFor="contact-message" style={{ display: 'block', fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.8rem', color: '#374151', marginBottom: '6px' }}>
                Message *
              </label>
              <div style={{ position: 'relative' }}>
                <MessageSquare size={15} style={{ position: 'absolute', left: '14px', top: '16px', color: '#9ca3af' }} />
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell us about yourself, your needs, or how you'd like to collaborate..."
                  value={form.message}
                  onChange={e => handleChange('message', e.target.value)}
                  aria-invalid={!!errors.message}
                  style={{
                    ...inputStyle(errors.message),
                    resize: 'vertical',
                    minHeight: '110px',
                    paddingTop: '14px',
                  }}
                  onFocus={e => { e.target.style.borderColor = '#2D5A27'; e.target.style.boxShadow = '0 0 0 3px rgba(45,90,39,0.1)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.message ? '#fca5a5' : 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
              {errors.message && <span role="alert" style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>{errors.message}</span>}
            </div>

            <motion.button
              id="contact-submit"
              type="submit"
              className="btn-primary"
              disabled={submitting}
              whileTap={{ scale: 0.97 }}
              style={{ width: '100%', justifyContent: 'center', opacity: submitting ? 0.8 : 1 }}
            >
              {submitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%' }}
                  />
                  Sending...
                </>
              ) : (
                <> <Send size={16} /> Send Message </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>

      {/* Responsive grid fix */}
      <style>{`
        @media (max-width: 860px) {
          #contact .container > div {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 520px) {
          #contact form > div:first-child,
          #contact form > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
