import { useEffect, useState } from 'react';

const scripts: Record<string, Promise<void>> = {};

function loadScript(src: string) {
  scripts[src] ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`could not load ${src}`));
    document.head.appendChild(script);
  });
  return scripts[src];
}

export function useAudiusSdk(apiKey: string) {
  const [sdk, setSdk] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    // loaded after the page shows, so a slow or blocked server can't leave it blank
    loadScript('https://cdn.jsdelivr.net/npm/web3@latest/dist/web3.min.js')
      .then(() => loadScript('https://cdn.jsdelivr.net/npm/@audius/sdk@latest/dist/sdk.min.js'))
      .then(() => {
        if (!cancelled) setSdk(window.audiusSdk({ apiKey }));
      })
      .catch((err) => {
        console.error('Audius SDK error:', err);
        if (!cancelled) setError('Music is unavailable right now.');
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey]);

  return { sdk, error };
}