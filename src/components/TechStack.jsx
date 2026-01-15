import React from 'react';
import { Code2, Database, Cpu, Cloud, Blocks, Zap } from 'lucide-react';

const TechStack = () => {
    const technologies = [
        {
            category: 'Frontend',
            icon: <Code2 size={24} />,
            stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS']
        },
        {
            category: 'Backend',
            icon: <Database size={24} />,
            stack: ['Node.js', 'Python', 'PostgreSQL', 'Redis']
        },
        {
            category: 'AI/ML',
            icon: <Cpu size={24} />,
            stack: ['OpenAI', 'LangChain', 'PyTorch', 'Hugging Face']
        },
        {
            category: 'Infrastructure',
            icon: <Cloud size={24} />,
            stack: ['AWS', 'Docker', 'Kubernetes', 'Vercel']
        },
        {
            category: 'Blockchain',
            icon: <Blocks size={24} />,
            stack: ['Solidity', 'Ethers.js', 'IPFS', 'The Graph']
        },
        {
            category: 'Tools',
            icon: <Zap size={24} />,
            stack: ['Git', 'Linear', 'Figma', 'Postman']
        }
    ];

    return (
        <section className="section" style={{ background: '#050505' }}>
            <div className="container">
                <div className="mb-16" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem' }}>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: '700',
                        marginBottom: '1rem',
                        fontFamily: 'Space Grotesk'
                    }}>
                        Our Tech Stack
                    </h2>
                    <p style={{ fontSize: '1.125rem', color: '#a3a3a3', lineHeight: '1.7' }}>
                        We build with cutting-edge technologies that enable rapid development and massive scale.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {technologies.map((tech, index) => (
                        <div
                            key={index}
                            className="card"
                            style={{
                                padding: '2rem',
                                textAlign: 'center',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                                borderRadius: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                margin: '0 auto 1.5rem'
                            }}>
                                {tech.icon}
                            </div>

                            <h3 style={{
                                fontSize: '1.25rem',
                                fontWeight: '600',
                                marginBottom: '1rem',
                                fontFamily: 'Space Grotesk'
                            }}>
                                {tech.category}
                            </h3>

                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                                justifyContent: 'center'
                            }}>
                                {tech.stack.map((item, i) => (
                                    <span
                                        key={i}
                                        style={{
                                            padding: '0.375rem 0.75rem',
                                            background: 'rgba(139, 92, 246, 0.1)',
                                            color: '#a78bfa',
                                            borderRadius: '0.5rem',
                                            fontSize: '0.875rem',
                                            fontWeight: '500'
                                        }}
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
