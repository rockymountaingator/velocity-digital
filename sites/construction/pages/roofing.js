import { useState } from 'react';
import Layout from '../components/Layout';
import Calculator from '../components/Calculator';
import AdSlot from '../components/AdSense';
import Link from 'next/link';

export default function RoofingCalculator() {
  const fields = [
    {
      name: 'roofLength',
      label: 'Roof Length (feet)',
      type: 'number',
      placeholder: '40',
      hint: 'Length at the eaves (bottom edge)',
      required: true
    },
    {
      name: 'roofWidth',
      label: 'Roof Width (feet)',
      type: 'number',
      placeholder: '30',
      hint: 'Width from eave to ridge',
      required: true
    },
    {
      name: 'pitch',
      label: 'Roof Pitch',
      type: 'select',
      options: [
        { value: 'flat', label: 'Flat / Low Slope (0-2/12)' },
        { value: '4', label: '4/12 (18.4°) - Standard' },
        { value: '6', label: '6/12 (26.6°) - Moderate' },
        { value: '8', label: '8/12 (33.7°) - Steep' },
        { value: '12', label: '12/12 (45°) - Very Steep' }
      ],
      required: true
    },
    {
      name: 'overhang',
      label: 'Eave Overhang (inches)',
      type: 'number',
      placeholder: '12',
      hint: 'How far the roof extends past the walls',
      required: false
    },
    {
      name: 'wastePercent',
      label: 'Waste Factor (%)',
      type: 'number',
      placeholder: '10',
      hint: 'Add extra for cuts, valleys, and ridges',
      required: false
    }
  ];

  const calculate = (values) => {
    const length = parseFloat(values.roofLength) || 0;
    const width = parseFloat(values.roofWidth) || 0;
    const pitch = values.pitch;
    const overhang = (parseFloat(values.overhang) || 12) / 12; // Convert to feet
    const wastePercent = (parseFloat(values.wastePercent) || 10) / 100;

    // Add overhang to dimensions
    const adjustedLength = length + (overhang * 2);
    const adjustedWidth = width + overhang;

    // Pitch multiplier
    const pitchMultipliers = {
      flat: 1.0,
      4: 1.054,
      6: 1.118,
      8: 1.202,
      12: 1.414
    };

    const multiplier = pitchMultipliers[pitch] || 1.0;

    // Calculate square footage
    const baseArea = adjustedLength * adjustedWidth;
    const roofArea = baseArea * multiplier;

    // Convert to roofing squares (100 sq ft = 1 square)
    const squares = roofArea / 100;

    // Add waste
    const totalSquares = squares * (1 + wastePercent);

    // Bundle calculations
    const shingleBundles = Math.ceil(totalSquares * 3); // 3 bundles per square
    const underlaymentRolls = Math.ceil(totalSquares / 2); // 2 squares per roll
    const ridgeCapBundles = Math.ceil(length / 25); // Approximate

    // Cost estimates
    const shingleCostPerBundle = 35; // Average architectural shingles
    const underlaymentCostPerRoll = 75;
    const ridgeCapCostPerBundle = 45;

    const totalShingleCost = shingleBundles * shingleCostPerBundle;
    const totalUnderlaymentCost = underlaymentRolls * underlaymentCostPerRoll;
    const totalRidgeCapCost = ridgeCapBundles * ridgeCapCostPerBundle;
    const totalMaterialCost = totalShingleCost + totalUnderlaymentCost + totalRidgeCapCost;

    return {
      length,
      width,
      adjustedLength,
      adjustedWidth,
      pitch,
      baseArea,
      roofArea,
      squares,
      totalSquares,
      shingleBundles,
      underlaymentRolls,
      ridgeCapBundles,
      totalShingleCost,
      totalUnderlaymentCost,
      totalRidgeCapCost,
      totalMaterialCost,
      wastePercent: wastePercent * 100
    };
  };

  const formatResult = (result) => (
    <div className="result-grid">
      <div className="result-highlight">
        <span className="label">Total Roof Area</span>
        <span className="value">{result.totalSquares.toFixed(1)} squares</span>
        <span className="hint">{result.roofArea.toFixed(0)} sq ft + {result.wastePercent.toFixed(0)}% waste</span>
      </div>

      <div className="result-breakdown">
        <h3>Area Breakdown</h3>
        
        <div className="breakdown-item">
          <span className="label">Base Dimensions</span>
          <span className="value">{result.length}' × {result.width}'</span>
        </div>

        <div className="breakdown-item">
          <span className="label">With Overhang</span>
          <span className="value">{result.adjustedLength.toFixed(1)}' × {result.adjustedWidth.toFixed(1)}'</span>
        </div>

        <div className="breakdown-item">
          <span className="label">Pitch Multiplier</span>
          <span className="value">{result.pitch === 'flat' ? '1.0 (flat)' : `${result.pitch}/12 pitch`}</span>
        </div>

        <div className="breakdown-item">
          <span className="label">Base Area</span>
          <span className="value">{result.baseArea.toFixed(0)} sq ft</span>
        </div>

        <div className="breakdown-item actual">
          <span className="label">Actual Roof Area</span>
          <span className="value">{result.roofArea.toFixed(0)} sq ft</span>
        </div>
      </div>

      <div className="materials-list">
        <h3>Materials Needed</h3>
        
        <div className="material-item">
          <span className="label">Shingle Bundles</span>
          <span className="value">{result.shingleBundles} bundles</span>
          <span className="sub">3 bundles per square</span>
        </div>

        <div className="material-item">
          <span className="label">Underlayment Rolls</span>
          <span className="value">{result.underlaymentRolls} rolls</span>
          <span className="sub">2 squares per roll</span>
        </div>

        <div className="material-item">
          <span className="label">Ridge Cap Bundles</span>
          <span className="value">{result.ridgeCapBundles} bundles</span>
          <span className="sub">For hip/ridge coverage</span>
        </div>

        <div className="cost-estimate">
          <span className="label">Estimated Material Cost</span>
          <span className="value">${result.totalMaterialCost.toLocaleString()}</span>
          <span className="sub">Shingles, underlayment, ridge caps</span>
        </div>
      </div>

      <div className="tips">
        <h4>💡 Roofing Tips</h4>
        <ul>
          <li>Always add 10-15% for waste on complex roofs with valleys</li>
          <li>Don't forget starter strips and drip edge</li>
          <li>Check if your area requires specific wind ratings</li>
          <li>Consider architectural shingles for better durability</li>
          <li>Get 3+ quotes from licensed contractors</li>
        </ul>
      </div>
    </div>
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Calculator",
    "name": "Roofing Material Calculator",
    "description": "Estimate roofing materials including shingles and underlayment",
    "url": "https://constructioncalculator.net/roofing",
    "applicationCategory": "BusinessApplication"
  };

  return (
    <Layout
      title="Roofing Material Calculator"
      description="Estimate shingles, underlayment, and roofing materials. Free construction calculator."
      siteName="Construction Calculator"
      canonicalUrl="https://constructioncalculator.net/roofing/"
    >
      <nav className="breadcrumb">
        <Link href="/">Home</Link> → Roofing Calculator
      </nav>

      <Calculator
        title="Roofing Material Calculator"
        description="Calculate how many shingles and roofing materials you need. Accounts for roof pitch and waste."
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
          color: #ea580c;
          text-decoration: none;
        }

        .result-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .result-highlight {
          background: linear-gradient(135deg, #ea580c, #c2410c);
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

        .result-breakdown h3,
        .materials-list h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .breakdown-item {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem;
          background: #f9fafb;
          border-radius: 6px;
          margin-bottom: 0.5rem;
        }

        .breakdown-item.actual {
          background: #fff7ed;
          border: 1px solid #fed7aa;
          font-weight: 500;
        }

        .materials-list {
          background: #f0f9ff;
          border: 1px solid #bae6fd;
          padding: 1.25rem;
          border-radius: 8px;
        }

        .material-item {
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px dashed #bae6fd;
        }

        .material-item:last-of-type {
          margin-bottom: 1rem;
        }

        .material-item .label,
        .cost-estimate .label {
          display: block;
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .material-item .value,
        .cost-estimate .value {
          font-size: 1.25rem;
          font-weight: 600;
          color: #0369a1;
        }

        .material-item .sub,
        .cost-estimate .sub {
          display: block;
          font-size: 0.75rem;
          color: #6b7280;
        }

        .cost-estimate {
          background: white;
          padding: 1rem;
          border-radius: 6px;
          border: 2px solid #3b82f6;
        }

        .tips {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          padding: 1.25rem;
          border-radius: 8px;
        }

        .tips h4 {
          margin-bottom: 0.75rem;
        }

        .tips ul {
          margin-left: 1.25rem;
          font-size: 0.875rem;
          color: #4b5563;
        }

        .tips li {
          margin-bottom: 0.25rem;
        }
      `}</style>
    </Layout>
  );
}
