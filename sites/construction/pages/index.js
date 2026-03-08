import Layout from '../components/Layout';
import AdSlot from '../components/AdSense';
import Link from 'next/link';

export default function Home() {
  const calculators = [
    {
      title: 'Concrete Volume Calculator',
      description: 'Calculate cubic yards of concrete needed for slabs, footings, and columns.',
      href: '/concrete',
      icon: '🏗️'
    },
    {
      title: 'Roofing Material Calculator',
      description: 'Estimate shingles, underlayment, and ridge caps needed for your roof.',
      href: '/roofing',
      icon: '🏠'
    },
    {
      title: 'Paint Coverage Calculator',
      description: 'Calculate gallons of paint needed for walls, ceilings, and trim.',
      href: '/paint',
      icon: '🎨'
    }
  ];

  return (
    <Layout
      title="Free Construction Calculators"
      description="Free calculators for concrete, roofing, and paint. Tools for contractors and DIYers."
      siteName="Construction Calculator"
      siteUrl="https://constructioncalculator.net"
      canonicalUrl="https://constructioncalculator.net/"
    >
      <div className="home">
        {/* Hero Section */}
        <section className="hero">
          <h1>Construction Calculator</h1>
          <p>Free tools to estimate materials for your construction projects.</p>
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
          <h2>Why Use Our Calculators?</h2>
          <div className="features">
            <div className="feature">
              <h3>📏 Accurate Estimates</h3>
              <p>Based on standard material coverage rates.</p>
            </div>
            <div className="feature">
              <h3>💰 Avoid Waste</h3>
              <p>Order the right amount the first time.</p>
            </div>
            <div className="feature">
              <h3>⚡ Quick & Easy</h3>
              <p>Get results instantly. No sign-up needed.</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section">
          <h2>Common Questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>How much concrete do I need for a 10x10 slab?</h3>
              <p>For a 4-inch thick 10x10 slab, you need about 1.25 cubic yards. Always add 10% extra for waste.</p>
            </div>
            <div className="faq-item">
              <h3>How do I calculate roofing squares?</h3>
              <p>One square covers 100 square feet. Measure your roof area and divide by 100. Add 10-15% for waste and overlaps.</p>
            </div>
            <div className="faq-item">
              <h3>How much does one gallon of paint cover?</h3>
              <p>One gallon typically covers 350-400 square feet. Two coats means you'll need double the paint.</p>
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
          color: #ea580c;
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
          color: #ea580c;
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
