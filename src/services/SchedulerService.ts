// src/services/SchedulerService.ts
import BackgroundActions from 'react-native-background-actions';
import { ScheduledMessage } from '../types';
import DatabaseService, { Schedule } from './DatabaseService';
import { PlatformService } from './PlatformService';
import { DateHelpers } from '../utils/dateHelpers';
import { logger } from '../utils/logger';

class SchedulerService {
  private isRunning = false;

  async startScheduler(): Promise<void> {
    if (this.isRunning) return;

    const options = {
      taskName: 'AutoMessenger Scheduler',
      taskTitle: 'Checking for scheduled messages...',
      taskDesc: 'AutoMessenger is running in the background',
      taskIcon: {
        name: 'ic_launcher',
        type: 'mipmap',
      },
      parameters: {
        delay: 60000, // Check every minute
      },
      // Android-specific
      color: '#ff00ff',
      linkingURI: '', // Deep link URI if needed
    };

    try {
      await BackgroundActions.start(this.backgroundTask, options);
      this.isRunning = true;
      logger.info('Scheduler started successfully');
    } catch (error: any) {
      logger.error('Error starting scheduler:', error);
      throw error;
    }
  }

  async stopScheduler(): Promise<void> {
    try {
      await BackgroundActions.stop();
      this.isRunning = false;
      logger.info('Scheduler stopped');
    } catch (error: any) {
      logger.error('Error stopping scheduler:', error);
    }
  }

  private backgroundTask = async (taskData: any): Promise<void> => {
    const delay = taskData?.parameters?.delay ?? 1000;

    while (BackgroundActions.isRunning()) {
      try {
        await this.checkAndExecuteSchedules();
      } catch (error) {
        logger.error('Background task error:', error);
      }

      await new Promise<void>(resolve => setTimeout(resolve, delay));
    }
  };

  private async checkAndExecuteSchedules(): Promise<void> {
    try {
      const todaySchedules = await DatabaseService.getTodaySchedules();
      const now = new Date();
      const currentTime = DateHelpers.formatTime(now);

      for (const schedule of todaySchedules) {
        if (schedule.time <= currentTime && schedule.status === 'pending') {
          await this.executeSchedule(schedule);
        }
      }
    } catch (error: any) {
      logger.error('Error checking schedules:', error);
    }
  }

  private async executeSchedule(schedule: Schedule): Promise<void> {
    logger.info('Executing schedule:', schedule.id);

    try {
      for (const platform of schedule.platforms) {
        try {
          await PlatformService.openPlatformWithMessage(
            platform,
            schedule.recipient,
            schedule.message
          );

          await DatabaseService.logMessage({
            schedule_id: schedule.id!,
            platform,
            recipient: schedule.recipient,
            message: schedule.message,
            status: 'sent',
          });

          await new Promise<void>(resolve => setTimeout(resolve, 2000));
        } catch (error: any) {
          logger.error(`Error sending to ${platform}:`, error);

          await DatabaseService.logMessage({
            schedule_id: schedule.id!,
            platform,
            recipient: schedule.recipient,
            message: schedule.message,
            status: 'failed',
            error_message: error.message || 'Unknown error',
          });
        }
      }

      const newStatus = schedule.schedule_type === 'once' ? 'sent' : 'pending';
      await DatabaseService.updateScheduleStatus(
        schedule.id!,
        newStatus,
        new Date().toISOString()
      );
    } catch (error: any) {
      logger.error('Error executing schedule:', error);
      await DatabaseService.updateScheduleStatus(schedule.id!, 'failed');
    }
  }

  async scheduleMessage(data: Omit<ScheduledMessage, 'id'>): Promise<void> {
    try {
      await DatabaseService.createSchedule(data);
      logger.info('Message scheduled successfully');

      if (!this.isRunning) {
        await this.startScheduler();
      }
    } catch (error: any) {
      logger.error('Error scheduling message:', error);
      throw error;
    }
  }
}

export default new SchedulerService();
