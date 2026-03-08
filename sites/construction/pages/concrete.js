import { useState } from 'react';
import Layout from '../components/Layout';
import Calculator from '../components/Calculator';
import AdSlot from '../components/AdSense';
import Link from 'next/link';

export default function ConcreteCalculator() {
  const fields = [
    {
      name: 'projectType',
      label: 'Project Type',
      type: 'select',
      options: [
        { value: 'slab', label: 'Concrete Slab (flatwork)' },
        { value: 'footing', label: 'Footings / Foundation' },
        { value: 'column', label: 'Column / Post' },
        { value: 'wall', label: 'Retaining Wall' }
      ],
      required: true
    },
    {
      name: 'length',
      label: 'Length (feet)',
      type: 'number',
      placeholder: '20',
      hint: 'Length of the area',
      required: true
    },
    {
      name: 'width',
      label: 'Width (feet)',
      type: 'number',
      placeholder: '10',
      hint: 'Width of the area',
      required: true
    },
    {
      name: 'depth',
      label: 'Depth (inches)',
      type: 'number',
      placeholder: '4',
      hint: 'Thickness of concrete',
      required: true
    },
    {
      name: 'wastePercent',
      label: 'Waste Factor (%)',
      type: 'number',
      placeholder: '5',
      hint: 'Add extra for spillage and uneven grade',
      required: false
    }
  ];

  const calculate = (values) => {
    const length = parseFloat(values.length) || 0;
    const width = parseFloat(values.width) || 0;
    const depth = parseFloat(values.depth) || 0;
    const wastePercent = (parseFloat(values.wastePercent) || 5) / 100;

    // Calculate cubic feet
    const depthFeet = depth / 12;
    const cubicFeet = length * width * depthFeet;

    // Convert to cubic yards (27 cubic feet = 1 cubic yard)
    const cubicYards = cubicFeet / 27;

    // Add waste factor
    const totalCubicYards = cubicYards * (1 + wastePercent);

    // Estimate number of concrete mixer trucks (10 yards per truck)
    const trucksNeeded = Math.ceil(totalCubicYards / 10);

    // Estimate cost (rough: $120-150 per cubic yard delivered)
    const lowCost = totalCubicYards * 120;
    const highCost = totalCubicYards * 150;

    // Number of 80lb bags needed (0.6 cubic feet per bag)
    const bagsNeeded = Math.ceil(cubicFeet / 0.6);

    return {
      length,
      width,
      depth,
      cubicFeet,
      cubicYards,
      totalCubicYards,
      trucksNeeded,
      lowCost,
      highCost,
      bagsNeeded,
      wastePercent: wastePercent * 100
    };
  };

  const formatResult = (result) => (
    <div className="result-grid">
      <div className="result-highlight">
        <span className="label">Concrete Needed</span>
        <span className="value">{result.totalCubicYards.toFixed(2)} yards³</span>
        <span className="hint">{result.cubicYards.toFixed(2)} yards + {result.wastePercent.toFixed(0)}% waste</span>
      </div>

      <div className="result-breakdown">
        <h3>Volume Breakdown</h3>
        
        <div className="breakdown-item">
          <span className="label">Dimensions</span>
          <span className="value">{result.length}' × {result.width}' × {result.depth}"</span>
        </div>

        <div className="breakdown-item">
          <span className="label">Volume (cubic feet)</span>
          <span className="value">{result.cubicFeet.toFixed(1)} ft³</span>
        </div>

        <div className="breakdown-item">
          <span className="label">Volume (cubic yards)</span>
          <span className="value">{result.cubicYards.toFixed(2)} yd³</span>
        </div>

        <div className="breakdown-item waste">
          <span className="label">Waste Factor ({result.wastePercent.toFixed(0)}%)</span>
          <span className="value">+{(result.totalCubicYards - result.cubicYards).toFixed(2)} yd³</span>
        </div>
      </div>

      <div className="delivery-info">
        <h3>Delivery Estimate</h3>
        
        <div className="info-row">
          <span className="label">Mixer Trucks Needed</span>
          <span className="value">{result.trucksNeeded} truck{result.trucksNeeded > 1 ? 's' : ''}</span>
          <span className="sub">(10 yards³ per truck)</span>
        </div>

        <div className="cost-estimate">
          <span className="label">Estimated Cost</span>
          <span className="value">${result.lowCost.toFixed(0)} - ${result.highCost.toFixed(0)}</span>
          <span className="sub">Delivered concrete ($120-150/yd³)</span>
        </div>

        <div className="bags-option">
          <span className="label">80lb Bags Needed (DIY)</span>
          <span className="value">{result.bagsNeeded.toLocaleString()} bags</span>
          <span className="sub">For small projects only</span>
        </div>
      </div>

      <div className="tips">
        <h4>💡 Tips</h4>
        <ul>
          <li>Order 5-10% extra for waste and variations in grade</li>
          <li>Have extra labor ready - concrete waits for no one</li>
          <li>Check weather forecast - avoid pouring in rain</li>
          <li>For large projects (&gt;2 yards), order ready-mix concrete</li>
        </ul>
      </div>
    </div>
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Calculator",
    "name": "Concrete Volume Calculator",
    "description": "Calculate concrete volume for slabs, footings, and columns",
    "url": "https://constructioncalculator.net/concrete",
    "applicationCategory": "BusinessApplication"
  };

  return (
    <Layout
      title="Concrete Volume Calculator"
      description="Calculate cubic yards of concrete needed for slabs, footings, and columns. Free construction calculator."
      siteName="Construction Calculator"
      canonicalUrl="https://constructioncalculator.net/concrete/"
    >
      <nav className="breadcrumb">
        <Link href="/">Home</Link> → Concrete Calculator
      </nav>

      <Calculator
        title="Concrete Volume Calculator"
        description="Calculate how much concrete you need. Enter dimensions in feet and inches."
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
        .delivery-info h3 {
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

        .breakdown-item.waste {
          background: #fff7ed;
          border: 1px solid #fed7aa;
        }

        .delivery-info {
          background: #f0f9ff;
          border: 1px solid #bae6fd;
          padding: 1.25rem;
          border-radius: 8px;
        }

        .info-row,
        .cost-estimate,
        .bags-option {
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px dashed #bae6fd;
        }

        .bags-option {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }

        .info-row .label,
        .cost-estimate .label,
        .bags-option .label {
          display: block;
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .info-row .value,
        .cost-estimate .value,
        .bags-option .value {
          font-size: 1.25rem;
          font-weight: 600;
          color: #0369a1;
        }

        .info-row .sub,
        .cost-estimate .sub,
        .bags-option .sub {
          display: block;
          font-size: 0.75rem;
          color: #6b7280;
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
