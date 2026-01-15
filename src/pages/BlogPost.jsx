import React, { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import gsap from 'gsap';

const blogPosts = {
  'scalable-ai-infrastructure': {
    title: 'Building Scalable AI Infrastructure: Lessons from Production',
    category: 'Engineering',
    date: 'Jan 12, 2026',
    readTime: '12 min read',
    author: 'Garvit',
    content: `
      <h2>The Challenge of Scale</h2>
      <p>When we first started building AI infrastructure at Revolving Hub, we quickly realized that the traditional approaches to system architecture wouldn't cut it. The demands of modern AI workloads—particularly those involving large language models—require a fundamentally different approach to infrastructure design.</p>
      
      <h3>Understanding the Problem Space</h3>
      <p>AI infrastructure needs to handle several unique challenges simultaneously:</p>
      <ul>
        <li><strong>Massive computational requirements:</strong> Training and inference for modern AI models require GPU clusters that can scale from dozens to thousands of nodes.</li>
        <li><strong>Data pipeline complexity:</strong> Managing petabytes of training data, ensuring data quality, and maintaining versioning across experiments.</li>
        <li><strong>Cost optimization:</strong> GPU time is expensive. Every minute of inefficiency translates directly to significant costs.</li>
        <li><strong>Latency sensitivity:</strong> For production inference, users expect sub-second response times, even for complex models.</li>
      </ul>

      <h2>Our Architecture Decisions</h2>
      <p>After months of iteration, we settled on a hybrid architecture that combines the best of both worlds: the flexibility of microservices with the performance of monolithic design where it matters.</p>

      <h3>1. Distributed Training Pipeline</h3>
      <p>We built our training infrastructure on top of Kubernetes, using custom operators to manage GPU allocation. The key innovation was implementing a smart scheduling system that:</p>
      <ul>
        <li>Predicts job completion times based on historical data</li>
        <li>Automatically preempts lower-priority jobs when high-priority work arrives</li>
        <li>Optimizes GPU utilization by bin-packing jobs efficiently</li>
      </ul>

      <h3>2. Model Serving Layer</h3>
      <p>For inference, we developed a custom serving layer that handles:</p>
      <ul>
        <li><strong>Dynamic batching:</strong> Automatically groups incoming requests to maximize GPU utilization</li>
        <li><strong>Model caching:</strong> Keeps frequently-used models in memory across multiple GPUs</li>
        <li><strong>Automatic scaling:</strong> Spins up additional instances based on queue depth and latency targets</li>
      </ul>

      <h2>Performance Optimizations</h2>
      <p>The devil is in the details. Here are some of the optimizations that made the biggest impact:</p>

      <h3>Quantization and Pruning</h3>
      <p>We implemented aggressive model compression techniques that reduced our inference costs by 60% while maintaining 99% of model accuracy. The key was finding the right balance between:</p>
      <ul>
        <li>INT8 quantization for most layers</li>
        <li>FP16 for attention mechanisms where precision matters</li>
        <li>Structured pruning to remove redundant parameters</li>
      </ul>

      <h3>Custom CUDA Kernels</h3>
      <p>For our most performance-critical operations, we wrote custom CUDA kernels that outperformed standard implementations by 2-3x. This required deep understanding of GPU architecture, but the payoff was worth it.</p>

      <h2>Monitoring and Observability</h2>
      <p>You can't optimize what you can't measure. We built comprehensive monitoring that tracks:</p>
      <ul>
        <li>GPU utilization and memory usage per job</li>
        <li>End-to-end latency broken down by component</li>
        <li>Cost per inference request</li>
        <li>Model accuracy drift over time</li>
      </ul>

      <h2>Lessons Learned</h2>
      <p>After a year in production, here are the key lessons:</p>
      <ol>
        <li><strong>Start simple, optimize later:</strong> Don't over-engineer from day one. Build something that works, measure it, then optimize the bottlenecks.</li>
        <li><strong>Cost matters as much as performance:</strong> The fastest solution isn't always the best if it bankrupts you. Always consider the cost-performance tradeoff.</li>
        <li><strong>Automation is essential:</strong> Manual intervention doesn't scale. Invest in automation early.</li>
        <li><strong>Plan for failure:</strong> GPUs fail. Networks partition. Design your system to handle these gracefully.</li>
      </ol>

      <h2>Looking Forward</h2>
      <p>The field of AI infrastructure is evolving rapidly. We're excited about emerging technologies like:</p>
      <ul>
        <li>Specialized AI chips that promise better performance per watt</li>
        <li>Federated learning for privacy-preserving AI</li>
        <li>Edge deployment for ultra-low latency applications</li>
      </ul>

      <p>Building scalable AI infrastructure is hard, but it's also incredibly rewarding. If you're working on similar problems, we'd love to hear from you.</p>
    `
  },
  'future-of-social': {
    title: 'The Future of Social: Why Decentralization Matters',
    category: 'Product',
    date: 'Jan 5, 2026',
    readTime: '10 min read',
    author: 'Pallavi',
    content: `
      <h2>The Problem with Centralized Social Media</h2>
      <p>Social media has fundamentally changed how we communicate, but it's also created unprecedented concentrations of power. A handful of companies control the digital public square, making decisions that affect billions of people with little accountability.</p>

      <h3>The Core Issues</h3>
      <ul>
        <li><strong>Privacy erosion:</strong> Your data is the product, sold to advertisers and data brokers</li>
        <li><strong>Algorithmic manipulation:</strong> Engagement-maximizing algorithms prioritize outrage over truth</li>
        <li><strong>Censorship concerns:</strong> Centralized platforms can silence voices arbitrarily</li>
        <li><strong>Lock-in effects:</strong> Your social graph is trapped in walled gardens</li>
      </ul>

      <h2>Enter Decentralization</h2>
      <p>Decentralized social protocols offer a fundamentally different approach. Instead of one company controlling everything, power is distributed across a network of independent nodes.</p>

      <h3>Key Principles</h3>
      <p>Our vision for decentralized social is built on these core principles:</p>

      <h4>1. User Ownership</h4>
      <p>You should own your data, your identity, and your social graph. Not a corporation. With decentralized protocols:</p>
      <ul>
        <li>Your identity is portable across platforms</li>
        <li>You control who sees your data</li>
        <li>You can take your followers anywhere</li>
      </ul>

      <h4>2. Algorithmic Choice</h4>
      <p>Instead of being force-fed an algorithm designed to maximize engagement, you should choose how content is ranked. Want chronological? Done. Want AI-curated? Your choice. Want community-moderated? Absolutely.</p>

      <h4>3. Interoperability</h4>
      <p>Different apps should be able to talk to each other. If you post on one platform, your followers on another should see it. This breaks down walled gardens and creates true competition.</p>

      <h2>Technical Architecture</h2>
      <p>Building decentralized social requires solving several hard technical problems:</p>

      <h3>Identity and Authentication</h3>
      <p>We use cryptographic keys for identity, similar to blockchain wallets but optimized for social use cases. This gives you:</p>
      <ul>
        <li>Self-sovereign identity that no one can take away</li>
        <li>Cryptographic proof of authorship</li>
        <li>Privacy-preserving authentication</li>
      </ul>

      <h3>Content Distribution</h3>
      <p>Instead of centralized servers, content is distributed across a network of nodes using a hybrid approach:</p>
      <ul>
        <li>IPFS for immutable content storage</li>
        <li>Distributed hash tables for discovery</li>
        <li>Edge caching for performance</li>
      </ul>

      <h3>Moderation at Scale</h3>
      <p>Decentralization doesn't mean no moderation. It means community-driven moderation:</p>
      <ul>
        <li>Users can subscribe to moderation services they trust</li>
        <li>Communities can set their own rules</li>
        <li>Transparent appeals processes</li>
      </ul>

      <h2>The User Experience Challenge</h2>
      <p>The biggest challenge isn't technical—it's UX. Decentralized systems are inherently more complex. Our goal is to hide that complexity:</p>

      <h3>Onboarding</h3>
      <p>We've designed an onboarding flow that feels as simple as traditional social media, while educating users about the benefits of decentralization:</p>
      <ol>
        <li>One-click signup with familiar OAuth providers</li>
        <li>Automatic key generation and backup</li>
        <li>Gradual introduction of advanced features</li>
      </ol>

      <h3>Performance</h3>
      <p>Decentralized doesn't mean slow. Through aggressive caching and smart prefetching, we've achieved load times competitive with centralized platforms.</p>

      <h2>Economic Sustainability</h2>
      <p>How do you build sustainable social media without surveillance capitalism? We're exploring several models:</p>

      <h3>Creator Monetization</h3>
      <ul>
        <li>Direct micropayments to creators</li>
        <li>Subscription tiers with exclusive content</li>
        <li>NFT-based collectibles and memberships</li>
      </ul>

      <h3>Infrastructure Costs</h3>
      <ul>
        <li>Node operators earn tokens for hosting</li>
        <li>Users can choose to self-host or pay for hosting</li>
        <li>Efficient protocols minimize bandwidth costs</li>
      </ul>

      <h2>The Road Ahead</h2>
      <p>We're still in the early days of decentralized social. The technology is maturing, but mainstream adoption requires:</p>
      <ul>
        <li>Better developer tools and documentation</li>
        <li>Killer apps that showcase the benefits</li>
        <li>Education about why decentralization matters</li>
      </ul>

      <p>The future of social media doesn't have to be controlled by a handful of corporations. Together, we can build something better—something that puts users first.</p>
    `
  },
  'evaluating-startups': {
    title: 'How We Evaluate Early-Stage Startups',
    category: 'Strategy',
    date: 'Dec 28, 2025',
    readTime: '8 min read',
    author: 'Garvit',
    content: `
      <h2>The Art and Science of Startup Evaluation</h2>
      <p>Evaluating early-stage startups is more art than science. At the seed stage, there's often limited data, no revenue, and sometimes not even a product. Yet, we need to make high-conviction bets. Here's our framework.</p>

      <h2>The Team: 60% of the Decision</h2>
      <p>At the early stage, the team is everything. We look for:</p>

      <h3>Founder-Market Fit</h3>
      <p>The best founders have an unfair advantage in their market. This could be:</p>
      <ul>
        <li><strong>Domain expertise:</strong> Years working in the industry they're disrupting</li>
        <li><strong>Technical depth:</strong> Unique technical skills that create a moat</li>
        <li><strong>Network effects:</strong> Relationships that accelerate go-to-market</li>
      </ul>

      <h3>Execution Velocity</h3>
      <p>We track how quickly founders move from idea to execution. Red flags include:</p>
      <ul>
        <li>Spending months on perfect pitch decks instead of building</li>
        <li>Analysis paralysis—over-researching instead of testing</li>
        <li>Inability to make decisions without perfect information</li>
      </ul>

      <h3>Learning Rate</h3>
      <p>The best founders are learning machines. We assess this by:</p>
      <ul>
        <li>How they've iterated based on user feedback</li>
        <li>Their ability to articulate what they've learned</li>
        <li>How they've changed their thinking over time</li>
      </ul>

      <h2>The Market: 25% of the Decision</h2>
      <p>We're looking for markets that are:</p>

      <h3>Large and Growing</h3>
      <p>We want markets with at least $1B+ potential. But size isn't everything—we also care about:</p>
      <ul>
        <li>Growth rate (10%+ annually)</li>
        <li>Structural tailwinds (regulatory changes, technology shifts)</li>
        <li>Defensibility potential</li>
      </ul>

      <h3>Timing</h3>
      <p>The best startups are "right on time"—not too early, not too late. We look for:</p>
      <ul>
        <li>Recent technology enablers (AI, blockchain, etc.)</li>
        <li>Changing user behaviors</li>
        <li>Regulatory shifts creating opportunities</li>
      </ul>

      <h2>The Product: 15% of the Decision</h2>
      <p>At the seed stage, the product is often rough. We care more about:</p>

      <h3>Product Insight</h3>
      <p>Does the team have a unique insight about the problem? The best products come from founders who understand something others don't.</p>

      <h3>Early Traction</h3>
      <p>Even without revenue, we look for signals:</p>
      <ul>
        <li>Organic user growth</li>
        <li>High engagement metrics</li>
        <li>Users paying (even small amounts)</li>
        <li>Strong word-of-mouth</li>
      </ul>

      <h2>Red Flags</h2>
      <p>Some things make us walk away immediately:</p>
      <ul>
        <li><strong>Founder conflicts:</strong> Unresolved tension in the founding team</li>
        <li><strong>Lack of focus:</strong> Trying to solve too many problems at once</li>
        <li><strong>Dishonesty:</strong> Any sign of misleading investors</li>
        <li><strong>Unwillingness to pivot:</strong> Being married to a solution instead of the problem</li>
      </ul>

      <h2>Our Investment Process</h2>
      <p>Once we're interested, our process is:</p>

      <h3>1. Initial Meeting (1 hour)</h3>
      <p>We want to understand:</p>
      <ul>
        <li>The problem you're solving</li>
        <li>Your unique insight</li>
        <li>Why now?</li>
        <li>Why you?</li>
      </ul>

      <h3>2. Deep Dive (2-3 hours)</h3>
      <p>We dig into:</p>
      <ul>
        <li>Product demo and roadmap</li>
        <li>Go-to-market strategy</li>
        <li>Unit economics (even if theoretical)</li>
        <li>Competitive landscape</li>
      </ul>

      <h3>3. Reference Checks</h3>
      <p>We talk to:</p>
      <ul>
        <li>Former colleagues and managers</li>
        <li>Early customers</li>
        <li>Other investors (if any)</li>
      </ul>

      <h3>4. Decision (48 hours)</h3>
      <p>We pride ourselves on fast decisions. If we're excited, we move quickly.</p>

      <h2>What We Bring Beyond Capital</h2>
      <p>Money is a commodity. We add value through:</p>
      <ul>
        <li><strong>Technical expertise:</strong> We've built and scaled products ourselves</li>
        <li><strong>Network:</strong> Introductions to customers, partners, and future investors</li>
        <li><strong>Operational support:</strong> Help with hiring, fundraising, and strategy</li>
        <li><strong>Honest feedback:</strong> We'll tell you the truth, even when it's hard to hear</li>
      </ul>

      <h2>Final Thoughts</h2>
      <p>Startup investing is humbling. We'll be wrong more often than we're right. But when we're right, we want to be really right—backing founders who build category-defining companies.</p>

      <p>If you're building something ambitious, we'd love to hear from you.</p>
    `
  }
};

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const contentRef = useRef(null);
  const post = blogPosts[slug];

  useEffect(() => {
    if (contentRef.current) {
      gsap.from(contentRef.current.children, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }
  }, [slug]);

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', paddingTop: '6rem' }}>
      {/* Header */}
      <div className="container" style={{ maxWidth: '800px' }}>
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: '#ffffff',
            fontSize: '0.9rem',
            fontWeight: '600',
            marginBottom: '3.5rem',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '0.75rem 1.25rem',
            borderRadius: '1rem',
            backdropFilter: 'blur(10px)',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateX(-5px)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateX(0)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <ArrowLeft size={18} /> Back to Home
        </button>

        {/* Post Header */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{
            display: 'inline-block',
            padding: '0.5rem 1rem',
            background: 'rgba(139, 92, 246, 0.1)',
            color: '#a78bfa',
            borderRadius: '0.5rem',
            fontSize: '0.875rem',
            fontWeight: '600',
            marginBottom: '1.5rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {post.category}
          </div>

          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '700',
            lineHeight: '1.1',
            marginBottom: '1.5rem',
            fontFamily: 'Space Grotesk',
            color: '#ffffff'
          }}>
            {post.title}
          </h1>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            color: '#a3a3a3',
            fontSize: '0.95rem',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={16} />
              {post.date}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={16} />
              {post.readTime}
            </div>
            <div>By {post.author}</div>
          </div>
        </div>

        {/* Post Content */}
        <article
          ref={contentRef}
          style={{
            color: '#d4d4d8',
            fontSize: '1.125rem',
            lineHeight: '1.8',
            paddingBottom: '6rem'
          }}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>

      <style>{`
        article h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          margin: 3rem 0 1.5rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        article h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #f4f4f5;
          margin: 2rem 0 1rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        article h4 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #e5e5e7;
          margin: 1.5rem 0 0.75rem;
        }
        article p {
          margin-bottom: 1.5rem;
          color: #d4d4d8;
        }
        article ul, article ol {
          margin: 1.5rem 0;
          padding-left: 2rem;
        }
        article li {
          margin-bottom: 0.75rem;
          color: #d4d4d8;
        }
        article strong {
          color: #ffffff;
          font-weight: 600;
        }
        article code {
          background: rgba(255, 255, 255, 0.05);
          padding: 0.2rem 0.4rem;
          border-radius: 0.25rem;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.9em;
          color: #e5e5e7;
        }
      `}</style>
    </div>
  );
};

export default BlogPost;
