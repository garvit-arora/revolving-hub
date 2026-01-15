import React, { useEffect, useRef } from 'react';
import { Lightbulb, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';

const Hero = () => {
    const heroRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-element', {
                y: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out'
            });
        }, heroRef);
        return () => ctx.revert();
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            ref={heroRef}
            className="section"
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                paddingTop: '6rem'
            }}
        >
            {/* Gradient Background */}
            <div style={{
                position: 'absolute',
                top: '0',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '800px',
                height: '800px',
                background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
                filter: 'blur(80px)',
                pointerEvents: 'none',
                zIndex: 0
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>

                    <div className="hero-element" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        background: 'rgba(139, 92, 246, 0.1)',
                        border: '1px solid rgba(139, 92, 246, 0.3)',
                        borderRadius: '2rem',
                        marginBottom: '2rem',
                        fontSize: '0.875rem',
                        color: '#a78bfa'
                    }}>
                        <div style={{
                            width: '8px',
                            height: '8px',
                            background: '#a78bfa',
                            borderRadius: '50%',
                            animation: 'pulse 2s infinite'
                        }} />
                        Currently accepting new ventures
                    </div>

                    <h1 className="hero-element" style={{
                        fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                        fontWeight: '700',
                        lineHeight: '1.1',
                        marginBottom: '1.5rem',
                        fontFamily: 'Space Grotesk'
                    }}>
                        Building companies that <br />
                        <span className="text-gradient">define the future</span>
                    </h1>

                    <p className="hero-element" style={{
                        fontSize: '1.25rem',
                        color: '#a3a3a3',
                        marginBottom: '3rem',
                        lineHeight: '1.7',
                        maxWidth: '700px',
                        margin: '0 auto 3rem'
                    }}>
                        We partner with exceptional founders to build and scale technology companies.
                        From AI infrastructure to next-gen social platforms.
                    </p>

                    <div className="hero-element" style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap'
                    }}>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/submit-idea')}
                        >
                            <Lightbulb size={18} /> Submit Your Idea
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={() => scrollToSection('ventures')}
                        >
                            View Portfolio <ArrowRight size={18} />
                        </button>
                    </div>

                </div>
            </div>

            <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
        </section>
    );
};

export default Hero;
