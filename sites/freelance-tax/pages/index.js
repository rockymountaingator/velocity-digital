import Layout from '../components/Layout';
import Link from 'next/link';

export default function Home() {
  const calculators = [
    {
      title: 'Quarterly Tax Estimator',
      description: 'Estimate your quarterly self-employment tax payments to avoid underpayment penalties.',
      href: '/quarterly-tax',
      icon: '📅'
    },
    {
      title: 'Self-Employment Tax Calculator',
      description: 'Calculate your total self-employment tax (Social Security + Medicare).',
      href: '/self-employment-tax',
      icon: '💼'
    },
    {
      title: 'Effective Tax Rate Calculator',
      description: 'Find your overall effective tax rate including federal, state, and self-employment taxes.',
      href: '/effective-tax-rate',
      icon: '📊'
    }
  ];

  return (
    <Layout
      title="Free Tax Calculators for Freelancers & 1099 Contractors"
      description="Calculate your quarterly taxes, self-employment tax, and effective tax rate. Free tools for freelancers, independent contractors, and self-employed professionals."
      siteName="Freelance Tax Calculator"
      siteUrl="https://freelancetaxcalculator.com"
      canonicalUrl="https://freelancetaxcalculator.com/"
    >
      <div className="home">
        <section className="hero">
          <h1>Freelance Tax Calculator</h1>
          <p>Free tax calculators for 1099 contractors, freelancers, and self-employed professionals.</p>
        </section>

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

        <section className="info-section">
          <h2>Why Use Our Tax Calculators?</h2>
          <div className="features">
            <div className="feature">
              <h3>🎯 Accurate Estimates</h3>
              <p>Based on 2024 tax brackets and self-employment tax rates.</p>
            </div>
            <div className="feature">
              <h3>🔒 Private & Secure</h3>
              <p>All calculations happen in your browser. We never store your data.</p>
            </div>
            <div className="feature">
              <h3>💯 Completely Free</h3>
              <p>No sign-up required. No limits. Use as often as you need.</p>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>What is self-employment tax?</h3>
              <p>Self-employment tax is the combination of Social Security (12.4%) and Medicare (2.9%) taxes that self-employed individuals must pay. The total rate is 15.3% on net earnings.</p>
            </div>
            <div className="faq-item">
              <h3>When are quarterly taxes due?</h3>
              <p>Quarterly estimated tax payments are due: April 15, June 15, September 15, and January 15 of the following year.</p>
            </div>
            <div className="faq-item">
              <h3>Do I need to pay quarterly taxes?</h3>
              <p>If you expect to owe $1,000 or more in taxes for the year, you generally must make quarterly estimated tax payments to avoid penalties.</p>
            </div>
          </div>
        </section>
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
          color: #059669;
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
          color: #059669;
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
