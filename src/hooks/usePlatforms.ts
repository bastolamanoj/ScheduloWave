import { useState, useEffect } from 'react';
import { PLATFORMS } from '../utils/constants';
import { PlatformService } from '../services/PlatformService';

export const usePlatforms = () => {
  const [availablePlatforms, setAvailablePlatforms] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const checkPlatformAvailability = async () => {
    setLoading(true);
    const available: string[] = [];

    for (const platform of Object.values(PLATFORMS)) {
      try {
        const isAvailable = await PlatformService.checkPlatformAvailability(platform.key);
        if (isAvailable) {
          available.push(platform.key);
        }
      } catch (error) {
        console.warn(`Error checking ${platform.name}:`, error);
      }
    }

    setAvailablePlatforms(available);
    setLoading(false);
  };

  useEffect(() => {
    checkPlatformAvailability();
  }, []);

  return {
    availablePlatforms,
    loading,
    refreshAvailability: checkPlatformAvailability,
  };
};