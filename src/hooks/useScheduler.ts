import { useState, useEffect } from 'react';
import SchedulerService from '../services/SchedulerService';
import { logger } from '../utils/logger';

export const useScheduler = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startScheduler = async (): Promise<boolean> => {
    setError(null);

    try {
      await SchedulerService.startScheduler();
      setIsRunning(true);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      logger.error('Error starting scheduler:', err);
      return false;
    }
  };

  const stopScheduler = async (): Promise<boolean> => {
    setError(null);

    try {
      await SchedulerService.stopScheduler();
      setIsRunning(false);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      logger.error('Error stopping scheduler:', err);
      return false;
    }
  };

  const scheduleMessage = async (data: any): Promise<boolean> => {
    setError(null);

    try {
      await SchedulerService.scheduleMessage(data);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      logger.error('Error scheduling message:', err);
      return false;
    }
  };

  return {
    isRunning,
    error,
    startScheduler,
    stopScheduler,
    scheduleMessage,
  };
};
