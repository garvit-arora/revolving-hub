import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (href) => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.querySelector(href);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.querySelector(href);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsOpen(false);
    };

    return (
        <>
            <nav
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    transition: 'all 0.3s ease',
                    background: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.4)',
                    backdropFilter: 'blur(15px)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    padding: scrolled ? '0.75rem 0' : '1.25rem 0'
                }}
            >
                <div className="container" style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    maxWidth: '1400px',
                    padding: '0 2rem'
                }}>
                    {/* Logo */}
                    <div
                        onClick={() => navigate('/')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            cursor: 'pointer',
                            flexShrink: 0
                        }}
                    >
                        <div style={{
                            width: '32px',
                            height: '32px',
                            background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: '900',
                            fontSize: '1rem'
                        }}>R</div>
                        <span style={{
                            fontSize: '1.25rem',
                            fontWeight: '700',
                            fontFamily: 'Space Grotesk',
                            color: 'white',
                            whiteSpace: 'nowrap'
                        }}>Revolving Hub</span>
                    </div>

                    {/* Desktop Nav - Visible only on big screens */}
                    <div className="desktop-nav" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2.5rem'
                    }}>
                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <a href="#ventures" onClick={(e) => { e.preventDefault(); handleNavClick('#ventures'); }} style={navLinkStyle}>Ventures</a>
                            <a href="#insights" onClick={(e) => { e.preventDefault(); handleNavClick('#insights'); }} style={navLinkStyle}>Insights</a>
                            <a href="#team" onClick={(e) => { e.preventDefault(); handleNavClick('#team'); }} style={navLinkStyle}>Team</a>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <button
                                onClick={() => navigate('/join-us')}
                                style={{
                                    padding: '0.6rem 1.2rem',
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    color: 'white',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: '0.6rem',
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: '0.2s',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                Join Us
                            </button>
                            <button
                                onClick={() => navigate('/submit-idea')}
                                style={{
                                    padding: '0.6rem 1.2rem',
                                    background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '0.6rem',
                                    fontSize: '0.9rem',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    transition: '0.2s',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                <Sparkles size={16} /> Submit Idea
                            </button>
                        </div>
                    </div>

                    {/* Mobile Hamburguer - Visible only on small screens */}
                    <button
                        className="mobile-btn"
                        onClick={() => setIsOpen(!isOpen)}
                        style={{
                            display: 'none',
                            color: 'white',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '0.5rem'
                        }}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Sidebar/Menu */}
                <div style={{
                    position: 'fixed',
                    top: 0,
                    right: isOpen ? 0 : '-100%',
                    width: '280px',
                    height: '100vh',
                    background: '#0a0a0a',
                    zIndex: 2000,
                    transition: '0.3s ease-out',
                    boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
                    padding: '4rem 2rem 2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2rem'
                }}>
                    <button onClick={() => setIsOpen(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: '#555' }}><X size={24} /></button>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <a href="#ventures" onClick={(e) => { e.preventDefault(); handleNavClick('#ventures'); }} style={mobileLinkStyle}>Ventures</a>
                        <a href="#insights" onClick={(e) => { e.preventDefault(); handleNavClick('#insights'); }} style={mobileLinkStyle}>Insights</a>
                        <a href="#team" onClick={(e) => { e.preventDefault(); handleNavClick('#team'); }} style={mobileLinkStyle}>Team</a>
                    </div>

                    <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button onClick={() => { navigate('/join-us'); setIsOpen(false); }} style={mobileButtonStyle}>Join Us</button>
                        <button onClick={() => { navigate('/submit-idea'); setIsOpen(false); }} style={{ ...mobileButtonStyle, background: '#8b5cf6', borderColor: '#8b5cf6' }}>Submit Idea</button>
                    </div>
                </div>
            </nav>

            {/* Global CSS for manual breakpoints */}
            <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .mobile-btn { display: block !important; }
        }
      `}</style>
        </>
    );
};

const navLinkStyle = {
    color: '#a3a3a3',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'color 0.2s'
};

const mobileLinkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1.25rem',
    fontWeight: '600'
};

const mobileButtonStyle = {
    padding: '1rem',
    background: 'rgba(255,255,255,0.05)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '0.75rem',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer'
};

export default Navigation;
