import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const Blog = () => {
    const navigate = useNavigate();

    const articles = [
        {
            slug: 'scalable-ai-infrastructure',
            category: 'Engineering',
            title: 'Building scalable AI infrastructure: Lessons from production',
            date: 'Jan 12, 2026',
            readTime: '12 min read'
        },
        {
            slug: 'future-of-social',
            category: 'Product',
            title: 'The future of social: Why decentralization matters',
            date: 'Jan 5, 2026',
            readTime: '10 min read'
        },
        {
            slug: 'evaluating-startups',
            category: 'Strategy',
            title: 'How we evaluate early-stage startups',
            date: 'Dec 28, 2025',
            readTime: '8 min read'
        }
    ];

    return (
        <section id="insights" className="section">
            <div className="container">

                <div className="mb-16" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem' }}>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: '700',
                        marginBottom: '1rem',
                        fontFamily: 'Space Grotesk'
                    }}>
                        Insights & Writing
                    </h2>
                    <p style={{ fontSize: '1.125rem', color: '#a3a3a3', lineHeight: '1.7' }}>
                        Thoughts on technology, product development, and company building.
                    </p>
                </div>

                <div className="grid grid-3" style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    {articles.map((article, index) => (
                        <div
                            key={index}
                            className="card"
                            onClick={() => navigate(`/blog/${article.slug}`)}
                            style={{
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                minHeight: '280px'
                            }}
                        >
                            <div>
                                <div style={{
                                    display: 'inline-block',
                                    padding: '0.375rem 0.75rem',
                                    background: 'rgba(139, 92, 246, 0.1)',
                                    color: '#a78bfa',
                                    borderRadius: '0.5rem',
                                    fontSize: '0.75rem',
                                    fontWeight: '600',
                                    marginBottom: '1.5rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    {article.category}
                                </div>

                                <h3 style={{
                                    fontSize: '1.5rem',
                                    fontWeight: '600',
                                    marginBottom: '1rem',
                                    lineHeight: '1.3',
                                    fontFamily: 'Space Grotesk'
                                }}>
                                    {article.title}
                                </h3>
                            </div>

                            <div>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    paddingTop: '1rem',
                                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                                    color: '#737373',
                                    fontSize: '0.875rem'
                                }}>
                                    <span>{article.date} · {article.readTime}</span>
                                    <ArrowUpRight size={16} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Blog;
