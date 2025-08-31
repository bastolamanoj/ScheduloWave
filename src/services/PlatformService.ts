// src/services/PlatformService.ts
import { Linking } from 'react-native';

export class PlatformService {
  static async sendWhatsApp(phone: string, message: string): Promise<boolean> {
    const url = `whatsapp://send?phone=${phone}&text=${encodeURIComponent(message)}`;
    const canOpen = await Linking.canOpenURL(url);

    if (canOpen) {
      await Linking.openURL(url);
      return true;
    }
    throw new Error('WhatsApp not installed');
  }

  static async sendGmail(email: string, subject: string, message: string): Promise<boolean> {
    const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    await Linking.openURL(url);
    return true;
  }

  static async sendViber(phone: string, message: string): Promise<boolean> {
    const url = `viber://chat?number=${phone}&text=${encodeURIComponent(message)}`;
    const canOpen = await Linking.canOpenURL(url);

    if (canOpen) {
      await Linking.openURL(url);
      return true;
    }
    throw new Error('Viber not installed');
  }

  static async sendInstagram(): Promise<boolean> {
    const url = 'instagram://';
    const canOpen = await Linking.canOpenURL(url);

    if (canOpen) {
      await Linking.openURL(url);
      return true;
    }
    throw new Error('Instagram not installed');
  }

  static async sendFacebook(): Promise<boolean> {
    const url = 'fb://';
    const canOpen = await Linking.canOpenURL(url);

    if (canOpen) {
      await Linking.openURL(url);
      return true;
    }
    throw new Error('Facebook not installed');
  }
}
