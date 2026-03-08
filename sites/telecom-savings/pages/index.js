import Layout from '../components/Layout';
import AdSlot from '../components/AdSense';
import Link from 'next/link';

export default function Home() {
  const calculators = [
    {
      title: 'Business Phone Cost Comparison',
      description: 'Compare VoIP vs traditional landline costs for your business.',
      href: '/phone-cost',
      icon: '📞'
    },
    {
      title: 'Internet Bandwidth Calculator',
      description: 'Calculate the internet speed your business actually needs.',
      href: '/bandwidth',
      icon: '🌐'
    },
    {
      title: 'UCaaS ROI Calculator',
      description: 'Calculate the return on investment for unified communications.',
      href: '/ucaas-roi',
      icon: '💼'
    }
  ];

  return (
    <Layout
      title="Free Business Telecom Calculators"
      description="Compare phone and internet costs, calculate bandwidth needs, and estimate UCaaS ROI. Free tools for businesses."
      siteName="Telecom Savings Calculator"
      siteUrl="https://telecomsavingscalc.com"
      canonicalUrl="https://telecomsavingscalc.com/"
    >
      <div className="home">
        {/* Hero Section */}
        <section className="hero">
          <h1>Telecom Savings Calculator</h1>
          <p>Free calculators to help businesses save money on phone and internet services.</p>
        </section>

        {/* AD SLOT 1: Below hero, before calculators */}
        <AdSlot position="below-hero" />

        {/* Calculator Grid */}
        <section className="calculators-grid">
          {calculators.map((calc) => (
            <Link href={calc.href} key={calc.href} className="calculator-card">
              <span className="card-icon">{calc.icon}</span>
              <h2>{calc.title}</h2>
              <p>{calc.description}</p>
              <span className="card-link">Calculate →</span>
            </Link>
          ))}
        </section>

        {/* AD SLOT 2: After calculators, natural break */}
        <AdSlot position="in-content" />

        {/* Info Section */}
        <section className="info-section">
          <h2>Why Compare Telecom Costs?</h2>
          <div className="features">
            <div className="feature">
              <h3>💰 Save Money</h3>
              <p>Businesses overpay by 30% on average. Find the best deal.</p>
            </div>
            <div className="feature">
              <h3>⚡ Get The Right Speed</h3>
              <p>Don't pay for bandwidth you don't need.</p>
            </div>
            <div className="feature">
              <h3>📊 Plan Your Upgrade</h3>
              <p>Calculate ROI before switching to UCaaS or VoIP.</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section">
          <h2>Common Telecom Questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>How much can I save switching to VoIP?</h3>
              <p>Most businesses save 40-60% compared to traditional phone lines. Use our calculator to see your specific savings.</p>
            </div>
            <div className="faq-item">
              <h3>How much bandwidth does my business need?</h3>
              <p>It depends on your team size and usage. A 10-person office typically needs 50-100 Mbps for smooth operations.</p>
            </div>
            <div className="faq-item">
              <h3>What is UCaaS?</h3>
              <p>Unified Communications as a Service — phone, video, messaging, and collaboration in one cloud platform.</p>
            </div>
          </div>
        </section>

        {/* AD SLOT 3: Below content, before footer */}
        <AdSlot position="below-content" />
      </div>

      <style jsx>{`
        .home {
          max-width: 900px;
          margin: 0 auto;
        }

        .hero {
          text-align: center;
          padding: 2rem 0;
        }

        .hero h1 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          color: #2563eb;
        }

        .hero p {
          font-size: 1.25rem;
          color: #6b7280;
        }

        .calculators-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin: 2rem 0;
        }

        .calculator-card {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          text-decoration: none;
          color: inherit;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .calculator-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
        }

        .card-icon {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 0.5rem;
        }

        .calculator-card h2 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }

        .calculator-card p {
          color: #6b7280;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .card-link {
          color: #2563eb;
          font-weight: 500;
        }

        .info-section {
          background: white;
          border-radius: 12px;
          padding: 2rem;
          margin: 2rem 0;
        }

        .info-section h2 {
          margin-bottom: 1.5rem;
        }

        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        .feature h3 {
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }

        .feature p {
          color: #6b7280;
          font-size: 0.9rem;
        }

        .faq-section {
          margin: 2rem 0;
        }

        .faq-section h2 {
          margin-bottom: 1.5rem;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .faq-item {
          background: white;
          border-radius: 8px;
          padding: 1.25rem;
        }

        .faq-item h3 {
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }

        .faq-item p {
          color: #6b7280;
          font-size: 0.9rem;
        }

        @media (max-width: 640px) {
          .hero h1 {
            font-size: 1.75rem;
          }

          .hero p {
            font-size: 1rem;
          }
        }
      `}</style>
    </Layout>
  );
}
