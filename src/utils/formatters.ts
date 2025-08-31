
// src/utils/formatters.ts
export class Formatters {
  static formatPhoneNumber(phone: string): string {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `+1${cleaned}`;
    }
    return phone;
  }

  static formatPlatformNames(platforms: string[]): string {
    if (platforms.length === 0) return 'No platforms';
    if (platforms.length === 1) return platforms[0];
    if (platforms.length === 2) return platforms.join(' & ');
    return `${platforms.slice(0, -1).join(', ')} & ${platforms[platforms.length - 1]}`;
  }

  static truncateMessage(message: string, maxLength: number = 50): string {
    if (message.length <= maxLength) return message;
    return `${message.substring(0, maxLength)}...`;
  }

  static formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  }
}
