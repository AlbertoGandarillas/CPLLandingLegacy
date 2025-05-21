'use client';

import Script from 'next/script';
import { useEffect } from 'react';

// Declare HubSpot types
declare global {
  interface Window {
    hbspt?: {
      forms: {
        create: (config: {
          portalId: string;
          formId: string;
        }) => void;
      };
    };
    hsConversationsSettings?: {
      loadImmediately: boolean;
      enableWidgetCookieBanner: boolean;
      disableAttachment: boolean;
      inlineEmbedSelector: string;
      widgetPosition: string;
    };
  }
}

export function HubSpotProvider() {
  useEffect(() => {
    // Initialize HubSpot chat widget
    const initializeHubSpot = () => {
      if (typeof window !== 'undefined' && window.hbspt) {
        try {
          window.hbspt.forms.create({
            portalId: '242161468',
            formId: 'your-form-id', // Replace with your actual form ID if needed
          });
        } catch (error) {
          console.error('Error initializing HubSpot form:', error);
        }
      }
    };

    // Add event listener for when HubSpot script loads
    window.addEventListener('load', initializeHubSpot);

    return () => {
      window.removeEventListener('load', initializeHubSpot);
    };
  }, []);

  return (
    <>
      {/* HubSpot Embed Script */}
      <Script
        id="hs-script-loader"
        src="https://js-na2.hs-scripts.com/242161468.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log('HubSpot script loaded successfully');
          // Initialize chat widget after script loads
          if (typeof window !== 'undefined' && window.hbspt) {
            try {
              window.hbspt.forms.create({
                portalId: '242161468',
                formId: 'your-form-id', // Replace with your actual form ID if needed
              });
            } catch (error) {
              console.error('Error initializing HubSpot form:', error);
            }
          }
        }}
        onError={(e) => {
          console.error('Error loading HubSpot script:', e);
        }}
      />

      {/* HubSpot Chat Widget Configuration */}
      <Script
        id="hs-chat-config"
        strategy="afterInteractive"
      >
        {`
          window.hsConversationsSettings = {
            loadImmediately: true,
            enableWidgetCookieBanner: false,
            disableAttachment: false,
            inlineEmbedSelector: '#hubspot-chat-widget',
            widgetPosition: 'bottom-right'
          };
        `}
      </Script>
    </>
  );
} 