import React from 'react';
import { Linkedin, Twitter, Github } from 'lucide-react';

const Team = () => {
    const members = [
        {
            name: 'Garvit',
            role: 'Founder & CEO',
            bio: 'Technical architect with a passion for building scalable systems. Previously led engineering at high-growth startups.',
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            social: {
                github: 'https://github.com/garvit-arora',
                linkedin: 'https://linkedin.com/in/garvit-',
                twitter: 'https://x.com/garvit_coder'
            }
        },
        {
            name: 'Pallavi',
            role: 'Co-Founder & Design Lead',
            bio: 'Product designer focused on creating intuitive experiences. Believes great design is invisible.',
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            social: {
                github: 'https://github.com/pallavithegod',
                linkedin: 'https://linkedin.com/in/pallavi-',
                twitter: 'https://x.com/pallavii'
            }
        }
    ];

    return (
        <section id="team" className="section" style={{ background: '#050505' }}>
            <div className="container">

                <div className="mb-16" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem' }}>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: '700',
                        marginBottom: '1rem',
                        fontFamily: 'Space Grotesk'
                    }}>
                        The Team
                    </h2>
                    <p style={{ fontSize: '1.125rem', color: '#a3a3a3', lineHeight: '1.7' }}>
                        A small team of builders obsessed with creating exceptional products.
                    </p>
                </div>

                <div className="grid grid-2" style={{ maxWidth: '900px', margin: '0 auto' }}>
                    {members.map((member, index) => (
                        <div
                            key={index}
                            className="card"
                            style={{
                                textAlign: 'center',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center'
                            }}
                        >
                            <div style={{
                                width: '120px',
                                height: '120px',
                                background: member.gradient,
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '3rem',
                                fontWeight: '700',
                                color: 'white',
                                marginBottom: '1.5rem',
                                fontFamily: 'Space Grotesk'
                            }}>
                                {member.name[0]}
                            </div>

                            <h3 style={{
                                fontSize: '1.75rem',
                                fontWeight: '700',
                                marginBottom: '0.5rem',
                                fontFamily: 'Space Grotesk'
                            }}>
                                {member.name}
                            </h3>

                            <p style={{
                                color: '#a3a3a3',
                                marginBottom: '1.5rem',
                                fontWeight: '500'
                            }}>
                                {member.role}
                            </p>

                            <p style={{
                                color: '#737373',
                                lineHeight: '1.7',
                                marginBottom: '2rem',
                                maxWidth: '400px'
                            }}>
                                {member.bio}
                            </p>

                            <div style={{
                                display: 'flex',
                                gap: '1rem',
                                color: '#737373'
                            }}>
                                <a
                                    href={member.social.twitter}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#737373'}
                                >
                                    <Twitter size={20} />
                                </a>
                                <a
                                    href={member.social.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#737373'}
                                >
                                    <Linkedin size={20} />
                                </a>
                                <a
                                    href={member.social.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#737373'}
                                >
                                    <Github size={20} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Team;
