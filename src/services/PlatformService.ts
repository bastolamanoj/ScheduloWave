// // src/services/PlatformService.ts
// import { Linking } from 'react-native';

// export class PlatformService {
//   static async sendWhatsApp(phone: string, message: string): Promise<boolean> {
//     const url = `whatsapp://send?phone=${phone}&text=${encodeURIComponent(message)}`;
//     const canOpen = await Linking.canOpenURL(url);

//     if (canOpen) {
//       await Linking.openURL(url);
//       return true;
//     }
//     throw new Error('WhatsApp not installed');
//   }

//   static async sendGmail(email: string, subject: string, message: string): Promise<boolean> {
//     const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
//     await Linking.openURL(url);
//     return true;
//   }

//   static async sendViber(phone: string, message: string): Promise<boolean> {
//     const url = `viber://chat?number=${phone}&text=${encodeURIComponent(message)}`;
//     const canOpen = await Linking.canOpenURL(url);

//     if (canOpen) {
//       await Linking.openURL(url);
//       return true;
//     }
//     throw new Error('Viber not installed');
//   }

//   static async sendInstagram(): Promise<boolean> {
//     const url = 'instagram://';
//     const canOpen = await Linking.canOpenURL(url);

//     if (canOpen) {
//       await Linking.openURL(url);
//       return true;
//     }
//     throw new Error('Instagram not installed');
//   }

//   static async sendFacebook(): Promise<boolean> {
//     const url = 'fb://';
//     const canOpen = await Linking.canOpenURL(url);

//     if (canOpen) {
//       await Linking.openURL(url);
//       return true;
//     }
//     throw new Error('Facebook not installed');
//   }
// }

import { Linking } from 'react-native';
import { PLATFORMS } from '../utils/constants';
import { logger } from '../utils/logger';

export class PlatformService {
  static async sendWhatsApp(phone: string, message: string): Promise<boolean> {
    try {
      const formattedPhone = phone.startsWith('+') ? phone : `+${phone}`;
      const url = `${PLATFORMS.WHATSAPP.urlScheme}?phone=${formattedPhone}&text=${encodeURIComponent(message)}`;

      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        logger.info('WhatsApp opened successfully');
        return true;
      }
      throw new Error('WhatsApp not installed');
    } catch (error) {
      logger.error('Error opening WhatsApp:', error);
      throw error;
    }
  }

  static async sendGmail(email: string, subject: string, message: string): Promise<boolean> {
    try {
      const url = `${PLATFORMS.GMAIL.urlScheme}${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      await Linking.openURL(url);
      logger.info('Gmail opened successfully');
      return true;
    } catch (error) {
      logger.error('Error opening Gmail:', error);
      throw error;
    }
  }

  static async sendViber(phone: string, message: string): Promise<boolean> {
    try {
      const url = `${PLATFORMS.VIBER.urlScheme}?number=${phone}&text=${encodeURIComponent(message)}`;
      const canOpen = await Linking.canOpenURL(url);

      if (canOpen) {
        await Linking.openURL(url);
        logger.info('Viber opened successfully');
        return true;
      }
      throw new Error('Viber not installed');
    } catch (error) {
      logger.error('Error opening Viber:', error);
      throw error;
    }
  }

  static async sendInstagram(): Promise<boolean> {
    try {
      const url = PLATFORMS.INSTAGRAM.urlScheme;
      const canOpen = await Linking.canOpenURL(url);

      if (canOpen) {
        await Linking.openURL(url);
        logger.info('Instagram opened successfully');
        return true;
      }
      throw new Error('Instagram not installed');
    } catch (error) {
      logger.error('Error opening Instagram:', error);
      throw error;
    }
  }

  static async sendFacebook(): Promise<boolean> {
    try {
      const url = PLATFORMS.FACEBOOK.urlScheme;
      const canOpen = await Linking.canOpenURL(url);

      if (canOpen) {
        await Linking.openURL(url);
        logger.info('Facebook opened successfully');
        return true;
      }
      throw new Error('Facebook not installed');
    } catch (error) {
      logger.error('Error opening Facebook:', error);
      throw error;
    }
  }

  static async checkPlatformAvailability(platformKey: string): Promise<boolean> {
    const platform = Object.values(PLATFORMS).find(p => p.key === platformKey);
    if (!platform) return false;

    try {
      return await Linking.canOpenURL(platform.urlScheme);
    } catch {
      return false;
    }
  }

  static async openPlatformWithMessage(
    platformKey: string,
    recipient: string,
    message: string
  ): Promise<boolean> {
    switch (platformKey) {
      case 'whatsapp':
        return this.sendWhatsApp(recipient, message);
      case 'gmail':
        return this.sendGmail(recipient, 'Automated Message', message);
      case 'viber':
        return this.sendViber(recipient, message);
      case 'instagram':
        return this.sendInstagram();
      case 'facebook':
        return this.sendFacebook();
      default:
        throw new Error(`Unsupported platform: ${platformKey}`);
    }
  }
}