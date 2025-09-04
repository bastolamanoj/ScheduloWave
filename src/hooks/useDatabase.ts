import { useState, useEffect } from 'react';
import { ScheduledMessage } from '../types';
import DatabaseService, { Schedule } from '../services/DatabaseService';
import { logger } from '../utils/logger';

export const useDatabase = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadSchedules = async (status?: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await DatabaseService.getAllSchedules(status);
      setSchedules(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      logger.error('Error loading schedules:', err);
    } finally {
      setLoading(false);
    }
  };

  const createSchedule = async (data: Omit<ScheduledMessage, 'id'>): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await DatabaseService.createSchedule(data);
      await loadSchedules(); // Refresh list
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      logger.error('Error creating schedule:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteSchedule = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await DatabaseService.deleteSchedule(id);
      await loadSchedules(); // Refresh list
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      logger.error('Error deleting schedule:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateScheduleStatus = async (id: number, status: string): Promise<boolean> => {
    try {
      await DatabaseService.updateScheduleStatus(id, status);
      await loadSchedules(); // Refresh list
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      logger.error('Error updating schedule status:', err);
      return false;
    }
  };

  useEffect(() => {
    loadSchedules();
  }, []);

  return {
    schedules,
    loading,
    error,
    loadSchedules,
    createSchedule,
    deleteSchedule,
    updateScheduleStatus,
  };
};
