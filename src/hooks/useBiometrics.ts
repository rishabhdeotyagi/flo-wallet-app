// src/hooks/useBiometric.ts
import { useState, useCallback } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';

export const useBiometric = () => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const authenticate = useCallback(async (): Promise<boolean> => {
    setIsAuthenticating(true);
    setError(null);

    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled  = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        // No biometric available on this device — treat as success
        // so the user isn't blocked from entering the app
        return true;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to access Flo',
        fallbackLabel: 'Use PIN',
        cancelLabel:   'Cancel',
      });

      if (!result.success) {
        setError('Authentication failed. Please try again.');
      }

      return result.success;
    } catch (err) {
      console.error('Biometric error:', err);
      setError('Something went wrong. Please try again.');
      return false;
    } finally {
      setIsAuthenticating(false);
    }
  }, []);

  return { authenticate, isAuthenticating, error };
};