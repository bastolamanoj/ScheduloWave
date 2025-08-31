// src/utils/dateHelpers.ts
export class DateHelpers {
  static formatTime(date: Date): string {
    return date.toTimeString().slice(0, 5);
  }

  static formatDate(date: Date): string {
    return date.toLocaleDateString('en-CA'); // YYYY-MM-DD format
  }

  static getCurrentDayKey(): string {
    const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return dayNames[new Date().getDay()];
  }

  static isToday(dateString: string): boolean {
    const today = new Date().toLocaleDateString('en-CA');
    return dateString === today;
  }

  static parseTime(timeString: string): Date {
    const [hours, minutes] = timeString.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
  }

  static shouldRunToday(schedule: any): boolean {
    const today = this.getCurrentDayKey();
    
    switch (schedule.schedule_type) {
      case 'daily':
        return true;
      case 'weekly':
        return schedule.days?.includes(today) || false;
      case 'once':
        return this.isToday(schedule.start_date);
      default:
        return false;
    }
  }
}
