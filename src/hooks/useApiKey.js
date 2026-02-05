/**
 * Hook for API key management
 */

import { useAppStore } from '../store/appStore.js';

export function useApiKey() {
  const {
    imageApiKey,
    setImageApiKey
  } = useAppStore();

  // Check if API key is configured
  const isConfigured = () => {
    return !!imageApiKey.trim();
  };

  return {
    imageApiKey,
    setImageApiKey,
    isConfigured
  };
}
