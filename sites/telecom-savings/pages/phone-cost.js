import { useState } from 'react';
import Layout from '../components/Layout';
import Calculator from '../components/Calculator';
import AdSlot from '../components/AdSense';
import Link from 'next/link';

export default function PhoneCostCalculator() {
  const fields = [
    {
      name: 'employees',
      label: 'Number of Employees',
      type: 'number',
      placeholder: '10',
      hint: 'How many phone lines do you need?',
      required: true
    },
    {
      name: 'currentType',
      label: 'Current Phone System',
      type: 'select',
      options: [
        { value: 'landline', label: 'Traditional Landline (POTS)' },
        { value: 'voip', label: 'VoIP / Cloud Phone' },
        { value: 'none', label: 'No current system' }
      ],
      required: true
    },
    {
      name: 'monthlyBill',
      label: 'Current Monthly Bill ($)',
      type: 'number',
      placeholder: '200',
      hint: 'Your current monthly phone bill',
      required: false
    },
    {
      name: 'features',
      label: 'Features Needed',
      type: 'select',
      options: [
        { value: 'basic', label: 'Basic calling only' },
        { value: 'standard', label: 'Standard (voicemail, caller ID)' },
        { value: 'advanced', label: 'Advanced (auto-attendant, mobile app)' }
      ],
      required: true
    }
  ];

  const calculate = (values) => {
    const employees = parseInt(values.employees) || 1;
    const currentType = values.currentType;
    const currentBill = parseFloat(values.monthlyBill) || 0;
    const features = values.features;

    // VoIP pricing (per user/month)
    const voipPricing = {
      basic: 15,
      standard: 25,
      advanced: 40
    };

    // Landline pricing (per line/month)
    const landlinePricing = {
      basic: 35,
      standard: 45,
      advanced: 60
    };

    const voipCost = employees * voipPricing[features];
    const landlineCost = employees * landlinePricing[features];

    let savings = 0;
    let savingsPercent = 0;

    if (currentType === 'landline' && currentBill > 0) {
      savings = currentBill - voipCost;
      savingsPercent = (savings / currentBill) * 100;
    } else if (currentType === 'none') {
      savings = 0;
    } else {
      savings = landlineCost - voipCost;
      savingsPercent = landlineCost > 0 ? (savings / landlineCost) * 100 : 0;
    }

    const annualSavings = savings * 12;
    const threeYearSavings = annualSavings * 3;

    return {
      employees,
      voipCost,
      landlineCost,
      currentBill,
      savings,
      savingsPercent,
      annualSavings,
      threeYearSavings,
      features
    };
  };

  const formatResult = (result) => (
    <div className="result-grid">
      <div className="result-highlight">
        <span className="label">Monthly Savings with VoIP</span>
        <span className="value">${result.savings.toFixed(0)}</span>
        <span className="hint">{result.savingsPercent.toFixed(0)}% reduction</span>
      </div>

      <div className="result-breakdown">
        <h3>Cost Comparison</h3>
        
        <div className="cost-row voip">
          <div>
            <span className="label">VoIP (Cloud Phone)</span>
            <span className="sub">{result.employees} users × {result.features} plan</span>
          </div>
          <span className="value">${result.voipCost.toFixed(0)}/mo</span>
        </div>

        <div className="cost-row landline">
          <div>
            <span className="label">Traditional Landline</span>
            <span className="sub">{result.employees} lines</span>
          </div>
          <span className="value">${result.landlineCost.toFixed(0)}/mo</span>
        </div>

        {result.currentBill > 0 && (
          <div className="cost-row current">
            <div>
              <span className="label">Your Current Bill</span>
            </div>
            <span className="value">${result.currentBill.toFixed(0)}/mo</span>
          </div>
        )}
      </div>

      <div className="savings-summary">
        <h3>Projected Savings</h3>
        <div className="savings-row">
          <span>Annual Savings</span>
          <span className="amount">${result.annualSavings.toLocaleString()}</span>
        </div>
        <div className="savings-row">
          <span>3-Year Savings</span>
          <span className="amount highlight">${result.threeYearSavings.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialCalculator",
    "name": "Business Phone Cost Comparison",
    "description": "Compare VoIP vs traditional landline costs for business",
    "url": "https://telecomsavingscalc.com/phone-cost",
    "applicationCategory": "FinanceApplication"
  };

  return (
    <Layout
      title="Business Phone Cost Comparison"
      description="Compare VoIP vs traditional landline costs. Free calculator for businesses."
      siteName="Telecom Savings Calculator"
      canonicalUrl="https://telecomsavingscalc.com/phone-cost/"
    >
      <nav className="breadcrumb">
        <Link href="/">Home</Link> → Phone Cost Comparison
      </nav>

      <Calculator
        title="Business Phone Cost Comparison"
        description="Compare the cost of VoIP (cloud phone) vs traditional landline service for your business."
        fields={fields}
        calculate={calculate}
        formatResult={formatResult}
        schemaData={schemaData}
      />

      {/* Ad after calculator */}
      <AdSlot position="below-content" />

      <style jsx>{`
        .breadcrumb {
          margin-bottom: 1rem;
          font-size: 0.875rem;
          color: #6b7280;
        }

        .breadcrumb a {
          color: #2563eb;
          text-decoration: none;
        }

        .result-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .result-highlight {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: white;
          padding: 1.5rem;
          border-radius: 12px;
          text-align: center;
        }

        .result-highlight .label {
          display: block;
          font-size: 0.875rem;
          opacity: 0.9;
          margin-bottom: 0.5rem;
        }

        .result-highlight .value {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
        }

        .result-highlight .hint {
          display: block;
          font-size: 0.875rem;
          opacity: 0.8;
          margin-top: 0.5rem;
        }

        .result-breakdown h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .cost-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: #f9fafb;
          border-radius: 8px;
          margin-bottom: 0.75rem;
        }

        .cost-row.voip {
          background: #eff6ff;
          border: 2px solid #bfdbfe;
        }

        .cost-row .label {
          display: block;
          font-weight: 500;
        }

        .cost-row .sub {
          display: block;
          font-size: 0.75rem;
          color: #6b7280;
        }

        .cost-row .value {
          font-size: 1.25rem;
          font-weight: 600;
        }

        .savings-summary {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          padding: 1.25rem;
          border-radius: 8px;
        }

        .savings-summary h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .savings-row {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0;
          border-bottom: 1px dashed #bbf7d0;
        }

        .savings-row:last-child {
          border-bottom: none;
          margin-top: 0.5rem;
          padding-top: 1rem;
          border-top: 2px solid #86efac;
        }

        .savings-row .amount {
          font-weight: 600;
          color: #059669;
        }

        .savings-row .amount.highlight {
          font-size: 1.25rem;
        }
      `}</style>
    </Layout>
  );
}
