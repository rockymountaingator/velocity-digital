import { useState } from 'react';
import Layout from '../components/Layout';
import Calculator from '../components/Calculator';
import AdSlot from '../components/AdSense';
import Link from 'next/link';

export default function PaintCalculator() {
  const fields = [
    {
      name: 'roomType',
      label: 'Room Type',
      type: 'select',
      options: [
        { value: 'interior', label: 'Interior Room' },
        { value: 'exterior', label: 'Exterior (siding)' },
        { value: 'ceiling', label: 'Ceiling Only' }
      ],
      required: true
    },
    {
      name: 'length',
      label: 'Room Length (feet)',
      type: 'number',
      placeholder: '12',
      hint: 'Longest wall dimension',
      required: true
    },
    {
      name: 'width',
      label: 'Room Width (feet)',
      type: 'number',
      placeholder: '10',
      hint: 'Shortest wall dimension',
      required: true
    },
    {
      name: 'height',
      label: 'Wall Height (feet)',
      type: 'number',
      placeholder: '8',
      hint: 'Ceiling to floor height',
      required: true
    },
    {
      name: 'doors',
      label: 'Number of Doors',
      type: 'number',
      placeholder: '1',
      hint: 'Standard door = 21 sq ft',
      required: false
    },
    {
      name: 'windows',
      label: 'Number of Windows',
      type: 'number',
      placeholder: '2',
      hint: 'Average window = 15 sq ft',
      required: false
    },
    {
      name: 'coats',
      label: 'Number of Coats',
      type: 'select',
      options: [
        { value: '1', label: '1 coat (same color)' },
        { value: '2', label: '2 coats (color change or new drywall)' }
      ],
      required: true
    }
  ];

  const calculate = (values) => {
    const length = parseFloat(values.length) || 0;
    const width = parseFloat(values.width) || 0;
    const height = parseFloat(values.height) || 0;
    const doors = parseInt(values.doors) || 0;
    const windows = parseInt(values.windows) || 0;
    const coats = parseInt(values.coats) || 1;
    const roomType = values.roomType;

    // Calculate wall area
    const perimeter = (length + width) * 2;
    const wallArea = perimeter * height;
    const ceilingArea = length * width;

    // Total area to paint
    let totalArea = wallArea;
    if (roomType === 'ceiling') {
      totalArea = ceilingArea;
    }

    // Subtract openings
    const doorArea = doors * 21; // Standard door ~21 sq ft
    const windowArea = windows * 15; // Average window ~15 sq ft
    const openingsArea = doorArea + windowArea;

    const netArea = totalArea - openingsArea;

    // Apply coats
    const paintedArea = netArea * coats;

    // Coverage rates (sq ft per gallon)
    const coverageRates = {
      interior: 350, // Paint
      exterior: 250, // Thicker application
      ceiling: 400   // Flat paint
    };

    const coverage = coverageRates[roomType] || 350;

    // Calculate gallons needed
    const gallonsNeeded = paintedArea / coverage;
    const quartsNeeded = Math.ceil((gallonsNeeded % 1) * 4);
    const wholeGallons = Math.floor(gallonsNeeded);

    // Round up to nearest practical amount
    const practicalGallons = Math.ceil(gallonsNeeded);

    // Cost estimate
    const paintCostPerGallon = roomType === 'exterior' ? 45 : 35;
    const estimatedCost = practicalGallons * paintCostPerGallon;

    return {
      length,
      width,
      height,
      perimeter,
      wallArea,
      ceilingArea,
      doorArea,
      windowArea,
      openingsArea,
      netArea,
      paintedArea,
      coats,
      gallonsNeeded,
      wholeGallons,
      quartsNeeded,
      practicalGallons,
      estimatedCost,
      roomType
    };
  };

  const formatResult = (result) => (
    <div className="result-grid">
      <div className="result-highlight">
        <span className="label">Paint Needed</span>
        <span className="value">{result.practicalGallons} gallon{result.practicalGallons > 1 ? 's' : ''}</span>
        <span className="hint">
          {result.wholeGallons > 0 && `${result.wholeGallons} gal`}
          {result.wholeGallons > 0 && result.quartsNeeded > 0 && ' + '}
          {result.quartsNeeded > 0 && `${result.quartsNeeded} qt`}
        </span>
      </div>

      <div className="result-breakdown">
        <h3>Area Breakdown</h3>
        
        {result.roomType !== 'ceiling' && (
          <>
            <div className="breakdown-item">
              <span className="label">Wall Perimeter</span>
              <span className="value">{result.perimeter.toFixed(0)} ft</span>
            </div>

            <div className="breakdown-item">
              <span className="label">Wall Area</span>
              <span className="value">{result.wallArea.toFixed(0)} sq ft</span>
            </div>
          </>
        )}

        {result.roomType === 'ceiling' && (
          <div className="breakdown-item">
            <span className="label">Ceiling Area</span>
            <span className="value">{result.ceilingArea.toFixed(0)} sq ft</span>
          </div>
        )}

        <div className="breakdown-item subtract">
          <span className="label">Doors ({result.doors > 0 ? result.doors : 0})</span>
          <span className="value">-{result.doorArea.toFixed(0)} sq ft</span>
        </div>

        <div className="breakdown-item subtract">
          <span className="label">Windows ({result.windows > 0 ? result.windows : 0})</span>
          <span className="value">-{result.windowArea.toFixed(0)} sq ft</span>
        </div>

        <div className="breakdown-item net">
          <span className="label">Net Area to Paint</span>
          <span className="value">{result.netArea.toFixed(0)} sq ft</span>
        </div>

        <div className="breakdown-item coats">
          <span className="label">× {result.coats} coat{result.coats > 1 ? 's' : ''}</span>
          <span className="value">{result.paintedArea.toFixed(0)} sq ft total</span>
        </div>
      </div>

      <div className="paint-info">
        <h3>Coverage & Cost</h3>
        
        <div className="info-row">
          <span className="label">Coverage Rate</span>
          <span className="value">
            {result.roomType === 'exterior' ? '~250 sq ft/gal' : 
             result.roomType === 'ceiling' ? '~400 sq ft/gal' : '~350 sq ft/gal'}
          </span>
        </div>

        <div className="info-row">
          <span className="label">Precise Amount</span>
          <span className="value">{result.gallonsNeeded.toFixed(2)} gallons</span>
        </div>

        <div className="cost-estimate">
          <span className="label">Estimated Paint Cost</span>
          <span className="value">${result.estimatedCost.toFixed(0)}</span>
          <span className="sub">Based on ${result.roomType === 'exterior' ? '45' : '35'}/gal average</span>
        </div>
      </div>

      <div className="tips">
        <h4>💡 Painting Tips</h4>
        <ul>
          <li>Buy all paint at once to ensure color consistency</li>
          <li>Add 10% extra for touch-ups and mistakes</li>
          <li>One gallon typically covers 350-400 sq ft with one coat</li>
          <li>Primer is recommended for new drywall or drastic color changes</li>
          <li>Don't forget primer, brushes, rollers, and tape!</li>
        </ul>
      </div>
    </div>
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Calculator",
    "name": "Paint Coverage Calculator",
    "description": "Calculate paint needed for walls, ceilings, and trim",
    "url": "https://constructioncalculator.net/paint",
    "applicationCategory": "BusinessApplication"
  };

  return (
    <Layout
      title="Paint Coverage Calculator"
      description="Calculate gallons of paint needed for rooms, ceilings, or exterior. Free construction calculator."
      siteName="Construction Calculator"
      canonicalUrl="https://constructioncalculator.net/paint/"
    >
      <nav className="breadcrumb">
        <Link href="/">Home</Link> → Paint Calculator
      </nav>

      <Calculator
        title="Paint Coverage Calculator"
        description="Calculate how much paint you need. Subtracts doors and windows automatically."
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
        .paint-info h3 {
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

        .breakdown-item.subtract {
          background: #fef2f2;
          color: #dc2626;
        }

        .breakdown-item.net {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          font-weight: 500;
        }

        .breakdown-item.coats {
          background: #fff7ed;
          border: 1px solid #fed7aa;
        }

        .paint-info {
          background: #f0f9ff;
          border: 1px solid #bae6fd;
          padding: 1.25rem;
          border-radius: 8px;
        }

        .info-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px dashed #bae6fd;
        }

        .cost-estimate {
          background: white;
          padding: 1rem;
          border-radius: 6px;
          border: 2px solid #3b82f6;
        }

        .cost-estimate .label {
          display: block;
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .cost-estimate .value {
          font-size: 1.5rem;
          font-weight: 600;
          color: #0369a1;
        }

        .cost-estimate .sub {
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
