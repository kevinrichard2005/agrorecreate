import { Sprout, Share2, MessageCircle, Camera, PlayCircle, Mail, Phone } from 'lucide-react';

const footerLinks = {
  Services: ['Farm-to-Market', 'Fisheries Access', 'Cold Chain Logistics', 'Price Intelligence', 'Cooperative Formation'],
  Resources: ['Farming Guides', 'Fisheries Guides', 'Legal Aid', 'Government Schemes', 'Training Videos'],
  Organization: ['About AgroLink', 'Our Team', 'Partners', 'Donate', 'Volunteer'],
};

const socials = [
  { icon: Share2, label: 'Facebook', href: '#' },
  { icon: MessageCircle, label: 'Twitter / X', href: '#' },
  { icon: Camera, label: 'Instagram', href: '#' },
  { icon: PlayCircle, label: 'YouTube', href: '#' },
];


export default function Footer() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      role="contentinfo"
      style={{
        background: 'linear-gradient(180deg, #0f1f0f 0%, #080f08 100%)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: '72px',
      }}
    >
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.8fr 1fr 1fr 1fr',
          gap: '48px',
          paddingBottom: '56px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{
                width: 42, height: 42,
                background: 'linear-gradient(135deg, #2D5A27, #3d7a35)',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Sprout size={22} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.15rem', color: 'white' }}>AgroLink</div>
                <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>NGO</div>
              </div>
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: '280px', marginBottom: '24px' }}>
              Bridging India's farmers and fisherfolk directly to fair markets. Building sustainable livelihoods, one harvest at a time.
            </p>
            {/* Contact mini */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
              <a href="tel:1800000000" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                <Phone size={13} /> 1800-XXX-XXXX (Toll Free)
              </a>
              <a href="mailto:support@agrolink.org.in" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                <Mail size={13} /> support@agrolink.org.in
              </a>
            </div>
            {/* Socials */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 36, height: 36,
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#2D5A27'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#2D5A27'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <div style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.85rem',
                color: 'white', marginBottom: '20px',
                textTransform: 'uppercase', letterSpacing: '0.08em',
              }}>
                {section}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={e => { e.preventDefault(); scrollTo('#home'); }}
                      style={{
                        fontFamily: 'Inter, sans-serif', fontSize: '0.875rem',
                        color: 'rgba(255,255,255,0.45)',
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.85)'}
                      onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '24px 0',
          flexWrap: 'wrap', gap: '12px',
        }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)' }}>
            © 2025 AgroLink NGO — Reg. No. 12-3456789. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Privacy Policy', 'Terms of Use', 'Accessibility'].map(link => (
              <a
                key={link}
                href="#"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', transition: 'color 0.2s ease' }}
                onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.3)'}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 560px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
