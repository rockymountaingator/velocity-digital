import { useState } from 'react';
import Layout from '../components/Layout';
import Calculator from '../components/Calculator';
import AdSlot from '../components/AdSense';
import Link from 'next/link';

export default function UCaaSROICalculator() {
  const fields = [
    {
      name: 'employees',
      label: 'Number of Employees',
      type: 'number',
      placeholder: '25',
      hint: 'Total employees who will use the system',
      required: true
    },
    {
      name: 'currentCost',
      label: 'Current Monthly Telecom Cost ($)',
      type: 'number',
      placeholder: '500',
      hint: 'Current phone + video conferencing costs',
      required: true
    },
    {
      name: 'ucaasCost',
      label: 'UCaaS Cost Per User ($/mo)',
      type: 'number',
      placeholder: '30',
      hint: 'Typical range: $20-50 per user',
      required: true
    },
    {
      name: 'productivityGain',
      label: 'Expected Productivity Gain (%)',
      type: 'number',
      placeholder: '10',
      hint: 'Time saved on better collaboration',
      required: true
    },
    {
      name: 'avgSalary',
      label: 'Average Employee Salary ($)',
      type: 'number',
      placeholder: '60000',
      hint: 'For calculating productivity value',
      required: true
    }
  ];

  const calculate = (values) => {
    const employees = parseInt(values.employees) || 1;
    const currentCost = parseFloat(values.currentCost) || 0;
    const ucaasCost = parseFloat(values.ucaasCost) || 0;
    const productivityGain = (parseFloat(values.productivityGain) || 0) / 100;
    const avgSalary = parseFloat(values.avgSalary) || 50000;

    // Monthly UCaaS cost
    const ucaasMonthly = employees * ucaasCost;

    // Cost savings
    const monthlySavings = currentCost - ucaasMonthly;
    const annualSavings = monthlySavings * 12;

    // Productivity value (hours saved × salary)
    // Assume 2080 working hours/year
    const hoursSavedPerYear = 2080 * productivityGain;
    const productivityValuePerEmployee = (hoursSavedPerYear / 2080) * avgSalary;
    const totalProductivityValue = productivityValuePerEmployee * employees;
    const monthlyProductivityValue = totalProductivityValue / 12;

    // Total monthly benefit
    const totalMonthlyBenefit = monthlySavings + monthlyProductivityValue;
    const totalAnnualBenefit = totalMonthlyBenefit * 12;

    // ROI
    const annualUcaasCost = ucaasMonthly * 12;
    const netBenefit = totalAnnualBenefit - annualUcaasCost;
    const roi = annualUcaasCost > 0 ? (netBenefit / annualUcaasCost) * 100 : 0;

    // Payback period (months)
    const paybackPeriod = totalMonthlyBenefit > 0 ? (ucaasMonthly / totalMonthlyBenefit) * 12 : 0;

    return {
      employees,
      currentCost,
      ucaasMonthly,
      monthlySavings,
      annualSavings,
      monthlyProductivityValue,
      totalMonthlyBenefit,
      totalAnnualBenefit,
      netBenefit,
      roi,
      paybackPeriod,
      productivityGain: productivityGain * 100
    };
  };

  const formatResult = (result) => (
    <div className="result-grid">
      <div className="result-highlight">
        <span className="label">Annual ROI</span>
        <span className="value">{result.roi.toFixed(0)}%</span>
        <span className="hint">Payback period: {result.paybackPeriod.toFixed(1)} months</span>
      </div>

      <div className="cost-comparison">
        <h3>Cost Comparison</h3>
        
        <div className="cost-row">
          <span className="label">Current Monthly Cost</span>
          <span className="value">${result.currentCost.toLocaleString()}</span>
        </div>

        <div className="cost-row new">
          <span className="label">UCaaS Monthly Cost</span>
          <span className="value">${result.ucaasMonthly.toLocaleString()}</span>
        </div>

        <div className="cost-row savings">
          <span className="label">Monthly Savings</span>
          <span className="value">${result.monthlySavings.toLocaleString()}</span>
        </div>
      </div>

      <div className="benefits-breakdown">
        <h3>Annual Benefits Breakdown</h3>
        
        <div className="benefit-row">
          <span className="label">Cost Savings</span>
          <span className="value">${result.annualSavings.toLocaleString()}</span>
        </div>

        <div className="benefit-row">
          <span className="label">
            Productivity Value
            <span className="sub">{result.productivityGain.toFixed(0)}% efficiency gain</span>
          </span>
          <span className="value">${(result.monthlyProductivityValue * 12).toLocaleString()}</span>
        </div>

        <div className="benefit-row total">
          <span className="label">Total Annual Benefit</span>
          <span className="value">${result.totalAnnualBenefit.toLocaleString()}</span>
        </div>

        <div className="benefit-row net">
          <span className="label">Net Annual Benefit</span>
          <span className="value">${result.netBenefit.toLocaleString()}</span>
        </div>
      </div>

      <div className="ucaas-features">
        <h3>Typical UCaaS Features</h3>
        <ul>
          <li>✅ Cloud phone system with mobile app</li>
          <li>✅ Video conferencing (Zoom/Teams integration)</li>
          <li>✅ Team messaging and collaboration</li>
          <li>✅ File sharing and screen sharing</li>
          <li>✅ Auto-attendant and call routing</li>
          <li>✅ Voicemail-to-email</li>
          <li>✅ Call recording and analytics</li>
          <li>✅ CRM integration</li>
        </ul>
      </div>
    </div>
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialCalculator",
    "name": "UCaaS ROI Calculator",
    "description": "Calculate return on investment for unified communications",
    "url": "https://telecomsavingscalc.com/ucaas-roi",
    "applicationCategory": "FinanceApplication"
  };

  return (
    <Layout
      title="UCaaS ROI Calculator"
      description="Calculate the return on investment for unified communications. Free calculator for business phone system upgrades."
      siteName="Telecom Savings Calculator"
      canonicalUrl="https://telecomsavingscalc.com/ucaas-roi/"
    >
      <nav className="breadcrumb">
        <Link href="/">Home</Link> → UCaaS ROI Calculator
      </nav>

      <Calculator
        title="UCaaS ROI Calculator"
        description="Calculate the return on investment for switching to a Unified Communications as a Service (UCaaS) platform."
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

        .cost-comparison h3,
        .benefits-breakdown h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .cost-row,
        .benefit-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          background: #f9fafb;
          border-radius: 6px;
          margin-bottom: 0.5rem;
        }

        .cost-row.new {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
        }

        .cost-row.savings {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
        }

        .cost-row.savings .value {
          color: #059669;
          font-weight: 600;
        }

        .benefit-row .label {
          display: flex;
          flex-direction: column;
        }

        .benefit-row .sub {
          font-size: 0.75rem;
          color: #6b7280;
          font-weight: normal;
        }

        .benefit-row.total {
          background: #eff6ff;
          border: 2px solid #3b82f6;
          font-weight: 600;
        }

        .benefit-row.net {
          background: #f0fdf4;
          border: 2px solid #10b981;
        }

        .benefit-row.net .value {
          color: #059669;
          font-weight: 700;
        }

        .ucaas-features {
          background: #f9fafb;
          padding: 1.25rem;
          border-radius: 8px;
        }

        .ucaas-features h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .ucaas-features ul {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 0.5rem;
          list-style: none;
        }

        .ucaas-features li {
          font-size: 0.875rem;
          color: #4b5563;
        }
      `}</style>
    </Layout>
  );
}
