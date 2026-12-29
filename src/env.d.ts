/// <reference types="astro/client" />

interface Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  sneyTrack?: (eventName: string, params?: Record<string, string | number | boolean>) => void;
  sneyOpenConsentBanner?: () => void;
  __sneyGaScriptLoaded?: boolean;
  __sneyGaConfigured?: boolean;
  __sneyGaConsentDefaulted?: boolean;
  __sneyGaEventsBound?: boolean;
  [key: `ga-disable-${string}`]: boolean | undefined;
}
