import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Sparkles, Zap } from 'lucide-react';

const Startups = () => {
  const navigate = useNavigate();

  const ventures = [
    {
      id: 'debtai',
      name: 'Debtai',
      tagline: 'AI-Powered Data Processing',
      description: 'Enterprise-grade AI infrastructure for automated data workflows. Built for scale.',
      url: 'https://debtai.in',
      route: '/debtai',
      icon: <Sparkles size={24} />,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 'sanchit',
      name: 'Sanchit',
      tagline: 'Next-Gen Social Platform',
      description: 'Decentralized social infrastructure with privacy-first architecture and real-time engagement.',
      url: 'https://sanchitapp.vercel.app',
      route: '/sanchit',
      icon: <Zap size={24} />,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  ];

  return (
    <section id="ventures" className="section" style={{ background: '#050505' }}>
      <div className="container">
        
        <div className="mb-16" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '700',
            marginBottom: '1rem',
            fontFamily: 'Space Grotesk'
          }}>
            Portfolio Companies
          </h2>
          <p style={{ fontSize: '1.125rem', color: '#a3a3a3', lineHeight: '1.7' }}>
            We're currently backing two high-growth ventures in AI and social infrastructure.
          </p>
        </div>

        <div className="grid grid-2" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {ventures.map((venture) => (
            <div
              key={venture.id}
              className="card"
              onClick={() => navigate(venture.route)}
              style={{
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                minHeight: '400px',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Gradient Overlay */}
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '200px',
                height: '200px',
                background: venture.gradient,
                opacity: 0.1,
                borderRadius: '50%',
                filter: 'blur(60px)',
                pointerEvents: 'none'
              }} />

              <div style={{
                width: '60px',
                height: '60px',
                background: venture.gradient,
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                marginBottom: '2rem'
              }}>
                {venture.icon}
              </div>

              <div style={{ flex: 1 }}>
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: '700',
                  marginBottom: '0.5rem',
                  fontFamily: 'Space Grotesk'
                }}>
                  {venture.name}
                </h3>
                <p style={{
                  color: '#a3a3a3',
                  marginBottom: '1.5rem',
                  fontWeight: '500'
                }}>
                  {venture.tagline}
                </p>
                <p style={{
                  color: '#737373',
                  lineHeight: '1.7',
                  marginBottom: '2rem'
                }}>
                  {venture.description}
                </p>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'white',
                fontWeight: '500',
                fontSize: '0.95rem'
              }}>
                View Project <ExternalLink size={16} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Startups;
