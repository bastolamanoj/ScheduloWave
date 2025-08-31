import { Alert } from 'react-native';
import { logger } from '../utils/logger';

export interface NotificationData {
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

class NotificationService {
  showAlert(data: NotificationData): void {
    Alert.alert(
      data.title,
      data.message,
      [{ text: 'OK', style: 'default' }],
      { cancelable: true }
    );
  }

  showConfirmation(
    title: string,
    message: string,
    onConfirm: () => void,
    onCancel?: () => void
  ): void {
    Alert.alert(
      title,
      message,
      [
        {
          text: 'Cancel',
          style: 'cancel',
          onPress: onCancel,
        },
        {
          text: 'Confirm',
          style: 'default',
          onPress: onConfirm,
        },
      ],
      { cancelable: true }
    );
  }

  showSuccess(message: string): void {
    this.showAlert({
      title: 'Success',
      message,
      type: 'success',
    });
  }

  showError(message: string): void {
    this.showAlert({
      title: 'Error',
      message,
      type: 'error',
    });
  }

  showWarning(message: string): void {
    this.showAlert({
      title: 'Warning',
      message,
      type: 'warning',
    });
  }
}
export default new NotificationService();