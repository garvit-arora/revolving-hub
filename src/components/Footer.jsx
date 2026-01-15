import React from 'react';
import { Twitter, Linkedin, Mail, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{
            padding: '4rem 0 2rem',
            background: '#050505',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
            <div className="container">
                {/* Main Content */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '3rem',
                    marginBottom: '3rem'
                }}>
                    {/* Brand */}
                    <div>
                        <h3 style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            marginBottom: '1rem',
                            fontFamily: 'Space Grotesk',
                            background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            Revolving Hub
                        </h3>
                        <p style={{
                            color: '#737373',
                            fontSize: '0.95rem',
                            lineHeight: '1.6'
                        }}>
                            Building the future, one venture at a time.
                        </p>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 style={{
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            marginBottom: '1rem',
                            color: 'white',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                        }}>
                            Company
                        </h4>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem'
                        }}>
                            <a href="#ventures" style={{ color: '#737373', fontSize: '0.95rem', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.target.style.color = 'white'}
                                onMouseLeave={(e) => e.target.style.color = '#737373'}>
                                Portfolio
                            </a>
                            <a href="#insights" style={{ color: '#737373', fontSize: '0.95rem', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.target.style.color = 'white'}
                                onMouseLeave={(e) => e.target.style.color = '#737373'}>
                                Insights
                            </a>
                            <a href="#team" style={{ color: '#737373', fontSize: '0.95rem', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.target.style.color = 'white'}
                                onMouseLeave={(e) => e.target.style.color = '#737373'}>
                                Team
                            </a>
                        </div>
                    </div>

                    {/* Ventures */}
                    <div>
                        <h4 style={{
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            marginBottom: '1rem',
                            color: 'white',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                        }}>
                            Ventures
                        </h4>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem'
                        }}>
                            <a href="/debtai" style={{ color: '#737373', fontSize: '0.95rem', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.target.style.color = 'white'}
                                onMouseLeave={(e) => e.target.style.color = '#737373'}>
                                Debtai
                            </a>
                            <a href="/sanchit" style={{ color: '#737373', fontSize: '0.95rem', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.target.style.color = 'white'}
                                onMouseLeave={(e) => e.target.style.color = '#737373'}>
                                Sanchit
                            </a>
                        </div>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 style={{
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            marginBottom: '1rem',
                            color: 'white',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                        }}>
                            Connect
                        </h4>
                        <div style={{
                            display: 'flex',
                            gap: '0.75rem'
                        }}>
                            {[
                                { Icon: Twitter, href: 'https://x.com/garvit_coder' },
                                { Icon: Linkedin, href: 'https://linkedin.com/in/garvit-' },
                                { Icon: Github, href: 'https://github.com/garvit-arora' },
                                { Icon: Mail, href: 'mailto:contact@revolvinghub.com' }
                            ].map(({ Icon, href }, i) => (
                                <a
                                    key={i}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        borderRadius: '0.5rem',
                                        color: '#737373',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                                        e.currentTarget.style.color = '#a78bfa';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                                        e.currentTarget.style.color = '#737373';
                                    }}
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{
                    paddingTop: '2rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    textAlign: 'center'
                }}>
                    <p style={{
                        fontSize: '0.875rem',
                        color: '#525252'
                    }}>
                        © 2026 Revolving Hub. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
