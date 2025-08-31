// src/utils/validators.ts
export class Validators {
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static isValidPhone(phone: string): boolean {
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
  }

  static isValidMessage(message: string): boolean {
    return message.trim().length > 0 && message.length <= 1000;
  }

  static isValidRecipient(recipient: string, platforms: string[]): boolean {
    if (!recipient.trim()) return false;

    const hasEmailPlatform = platforms.some(p => p === 'gmail');
    const hasPhonePlatform = platforms.some(p => 
      ['whatsapp', 'viber'].includes(p)
    );

    if (hasEmailPlatform && !this.isValidEmail(recipient)) {
      return false;
    }

    if (hasPhonePlatform && !this.isValidPhone(recipient)) {
      return false;
    }

    return true;
  }
}
