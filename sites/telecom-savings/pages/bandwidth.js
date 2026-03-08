import { useState } from 'react';
import Layout from '../components/Layout';
import Calculator from '../components/Calculator';
import AdSlot from '../components/AdSense';
import Link from 'next/link';

export default function BandwidthCalculator() {
  const fields = [
    {
      name: 'employees',
      label: 'Number of Employees',
      type: 'number',
      placeholder: '10',
      hint: 'How many people will use the internet?',
      required: true
    },
    {
      name: 'videoCalls',
      label: 'Simultaneous Video Calls',
      type: 'number',
      placeholder: '3',
      hint: 'How many people on video calls at the same time?',
      required: true
    },
    {
      name: 'cloudApps',
      label: 'Cloud Apps Used',
      type: 'select',
      options: [
        { value: 'light', label: 'Email and web browsing only' },
        { value: 'medium', label: 'Email, cloud storage, some video' },
        { value: 'heavy', label: 'Heavy cloud usage, video, file sharing' }
      ],
      required: true
    },
    {
      name: 'guestWifi',
      label: 'Guest WiFi Needed?',
      type: 'select',
      options: [
        { value: 'no', label: 'No guests' },
        { value: 'light', label: 'Occasional guests' },
        { value: 'heavy', label: 'Frequent guests/customers' }
      ],
      required: true
    }
  ];

  const calculate = (values) => {
    const employees = parseInt(values.employees) || 1;
    const videoCalls = parseInt(values.videoCalls) || 0;
    const cloudApps = values.cloudApps;
    const guestWifi = values.guestWifi;

    // Base per employee (Mbps)
    const basePerEmployee = {
      light: 5,
      medium: 10,
      heavy: 20
    };

    // Video call bandwidth (upload + download)
    const videoBandwidth = videoCalls * 3; // 3 Mbps per HD video call

    // Base calculation
    let totalBandwidth = employees * basePerEmployee[cloudApps];

    // Add video call overhead
    totalBandwidth += videoBandwidth;

    // Add guest wifi
    if (guestWifi === 'light') {
      totalBandwidth += 25;
    } else if (guestWifi === 'heavy') {
      totalBandwidth += 50;
    }

    // Add buffer (25% overhead)
    const recommendedBandwidth = Math.ceil(totalBandwidth * 1.25);

    // Common plan sizes
    const planSizes = [25, 50, 100, 200, 500, 1000];
    const recommendedPlan = planSizes.find(size => size >= recommendedBandwidth) || 1000;

    // Upload is typically 1/10 of download for cable, 1/2 for fiber
    const uploadEstimate = Math.ceil(recommendedBandwidth / 10);
    const fiberUpload = Math.ceil(recommendedBandwidth / 2);

    return {
      employees,
      videoCalls,
      cloudApps,
      guestWifi,
      baseNeed: employees * basePerEmployee[cloudApps],
      videoNeed: videoBandwidth,
      guestNeed: guestWifi === 'light' ? 25 : guestWifi === 'heavy' ? 50 : 0,
      totalBandwidth,
      recommendedBandwidth,
      recommendedPlan,
      uploadEstimate,
      fiberUpload
    };
  };

  const formatResult = (result) => (
    <div className="result-grid">
      <div className="result-highlight">
        <span className="label">Recommended Speed</span>
        <span className="value">{result.recommendedPlan} Mbps</span>
        <span className="hint">Download / {result.fiberUpload} Mbps Upload (fiber)</span>
      </div>

      <div className="result-breakdown">
        <h3>Bandwidth Breakdown</h3>
        
        <div className="breakdown-item">
          <span className="label">Employees ({result.employees})</span>
          <span className="value">{result.baseNeed} Mbps</span>
        </div>

        {result.videoNeed > 0 && (
          <div className="breakdown-item">
            <span className="label">Video Calls ({result.videoCalls} simultaneous)</span>
            <span className="value">+{result.videoNeed} Mbps</span>
          </div>
        )}

        {result.guestNeed > 0 && (
          <div className="breakdown-item">
            <span className="label">Guest WiFi</span>
            <span className="value">+{result.guestNeed} Mbps</span>
          </div>
        )}

        <div className="breakdown-item total">
          <span className="label">Base Need</span>
          <span className="value">{result.totalBandwidth} Mbps</span>
        </div>

        <div className="breakdown-item buffer">
          <span className="label">Buffer (25% overhead)</span>
          <span className="value">+{result.recommendedBandwidth - result.totalBandwidth} Mbps</span>
        </div>
      </div>

      <div className="recommendations">
        <h3>What to Look For</h3>
        
        <div className="rec-item">
          <strong>Download Speed:</strong> {result.recommendedPlan} Mbps minimum
        </div>

        <div className="rec-item">
          <strong>Upload Speed:</strong> At least {result.uploadEstimate} Mbps
          <span className="note">Cable internet typically has slower upload</span>
        </div>

        <div className="rec-item highlight">
          <strong>💡 Tip:</strong> If you do a lot of video conferencing, consider fiber internet 
          for symmetrical speeds ({result.fiberUpload} Mbps upload).
        </div>
      </div>
    </div>
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Calculator",
    "name": "Internet Bandwidth Calculator",
    "description": "Calculate business internet bandwidth requirements",
    "url": "https://telecomsavingscalc.com/bandwidth",
    "applicationCategory": "BusinessApplication"
  };

  return (
    <Layout
      title="Internet Bandwidth Calculator"
      description="Calculate how much internet speed your business needs. Free calculator for business internet planning."
      siteName="Telecom Savings Calculator"
      canonicalUrl="https://telecomsavingscalc.com/bandwidth/"
    >
      <nav className="breadcrumb">
        <Link href="/">Home</Link> → Bandwidth Calculator
      </nav>

      <Calculator
        title="Internet Bandwidth Calculator"
        description="Calculate the internet speed your business needs based on employees, video calls, and cloud usage."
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

        .breakdown-item {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem;
          background: #f9fafb;
          border-radius: 6px;
          margin-bottom: 0.5rem;
        }

        .breakdown-item.total {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          font-weight: 500;
        }

        .breakdown-item.buffer {
          background: #fef3c7;
          border: 1px solid #fde68a;
        }

        .recommendations {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          padding: 1.25rem;
          border-radius: 8px;
        }

        .recommendations h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .rec-item {
          margin-bottom: 0.75rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px dashed #bbf7d0;
        }

        .rec-item:last-child {
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }

        .rec-item .note {
          display: block;
          font-size: 0.75rem;
          color: #6b7280;
          margin-top: 0.25rem;
        }

        .rec-item.highlight {
          background: white;
          padding: 1rem;
          border-radius: 6px;
          margin-top: 0.5rem;
        }
      `}</style>
    </Layout>
  );
}
