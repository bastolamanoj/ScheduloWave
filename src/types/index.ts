// src/types/index.ts - Global TypeScript interfaces
export interface Platform {
  key: string;
  name: string;
  icon: string;
  color: string;
  packageName: string;
  urlScheme: string;
}

export interface ScheduledMessage {
  id?: number;
  platforms: string[];
  recipient: string;
  message: string;
  schedule_type: 'once' | 'daily' | 'weekly' | 'custom';
  days?: string[];
  time: string;
  start_date?: string;
  end_date?: string;
  status: 'pending' | 'sent' | 'failed' | 'cancelled';
  created_at?: string;
  updated_at?: string;
  last_sent?: string;
}

export interface MessageLog {
  id?: number;
  schedule_id: number;
  platform: string;
  recipient: string;
  message: string;
  status: 'sent' | 'failed';
  error_message?: string;
  sent_at?: string;
}

export interface NavigationProps {
  navigation: any;
  route?: any;
}
