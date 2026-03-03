import { useEffect } from 'react';

/**
 * Google AdSense Component
 * 
 * Usage:
 * <AdSense slot="header" format="horizontal" />
 * <AdSense slot="sidebar" format="vertical" />
 * <AdSense slot="in-article" format="fluid" />
 */
export default function AdSense({ 
  slot,
  format = 'auto',
  responsive = true,
  style = {}
}) {
  
  useEffect(() => {
    // Push ad to AdSense queue after component mounts
    try {
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        window.adsbygoogle.push({});
      }
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  // Default styles based on format
  const defaultStyles = {
    display: 'block',
    textAlign: 'center',
    minHeight: format === 'vertical' ? '600px' : '90px',
    ...style
  };

  return (
    <div className="ad-wrapper">
      <ins
        className="adsbygoogle"
        style={defaultStyles}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX'}
        data-ad-slot={process.env[`NEXT_PUBLIC_ADSENSE_SLOT_${slot.toUpperCase()}`] || ''}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
      
      <style jsx>{`
        .ad-wrapper {
          margin: 1.5rem auto;
          min-height: ${format === 'vertical' ? '600px' : '90px'};
          background: #f0f0f0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        /* Hide placeholder in production */
        .ad-wrapper::before {
          content: '';
        }
      `}</style>
    </div>
  );
}

/**
 * In-Article Ad Component
 */
export function InArticleAd() {
  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block', textAlign: 'center' }}
      data-ad-layout="in-article"
      data-ad-format="fluid"
      data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX'}
      data-ad-slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE || ''}
    />
  );
}

/**
 * Anchor Ad (Mobile sticky bottom)
 * Note: Usually auto-placed by AdSense auto ads
 */
export function AnchorAd() {
  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block' }}
      data-ad-format="anchor"
      data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX'}
      data-ad-slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ANCHOR || ''}
    />
  );
}

/**
 * AdSense Script Loader
 * Add this to _document.js or _app.js
 */
export function AdSenseScript() {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX';
  
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
      crossOrigin="anonymous"
      strategy="lazyOnload"
    />
  );
}
