
// src/utils/constants.ts
import { Platform } from '../types';

export const PLATFORMS: Record<string, Platform> = {
  WHATSAPP: {
    key: 'whatsapp',
    name: 'WhatsApp',
    icon: 'whatsapp',
    color: '#25D366',
    packageName: 'com.whatsapp',
    urlScheme: 'whatsapp://send',
  },
  GMAIL: {
    key: 'gmail',
    name: 'Gmail',
    icon: 'gmail',
    color: '#EA4335',
    packageName: 'com.google.android.gm',
    urlScheme: 'mailto:',
  },
  INSTAGRAM: {
    key: 'instagram',
    name: 'Instagram',
    icon: 'instagram',
    color: '#E4405F',
    packageName: 'com.instagram.android',
    urlScheme: 'instagram://',
  },
  FACEBOOK: {
    key: 'facebook',
    name: 'Facebook',
    icon: 'facebook',
    color: '#1877F2',
    packageName: 'com.facebook.katana',
    urlScheme: 'fb://',
  },
  VIBER: {
    key: 'viber',
    name: 'Viber',
    icon: 'message-text',
    color: '#665CAC',
    packageName: 'com.viber.voip',
    urlScheme: 'viber://chat',
  },
};

export const SCHEDULE_TYPES = {
  ONCE: 'once' as const,
  DAILY: 'daily' as const,
  WEEKLY: 'weekly' as const,
  CUSTOM: 'custom' as const,
};

export const MESSAGE_STATUS = {
  PENDING: 'pending' as const,
  SENT: 'sent' as const,
  FAILED: 'failed' as const,
  CANCELLED: 'cancelled' as const,
};

export const DAYS = [
  { key: 'mon', label: 'Mon', full: 'Monday' },
  { key: 'tue', label: 'Tue', full: 'Tuesday' },
  { key: 'wed', label: 'Wed', full: 'Wednesday' },
  { key: 'thu', label: 'Thu', full: 'Thursday' },
  { key: 'fri', label: 'Fri', full: 'Friday' },
  { key: 'sat', label: 'Sat', full: 'Saturday' },
  { key: 'sun', label: 'Sun', full: 'Sunday' },
];

export const DB_CONFIG = {
  name: 'automessenger.db',
  version: '1.0',
  displayName: 'AutoMessenger Database',
  size: 2000000,
};
