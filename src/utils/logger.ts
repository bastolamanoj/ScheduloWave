class Logger {
  info(message: string, data?: any): void {
    console.log(`[INFO] ${message}`, data ?? '');
  }

  error(message: string, error?: any): void {
    console.error(`[ERROR] ${message}`, error ?? '');
  }

  warn(message: string, data?: any): void {
    console.warn(`[WARN] ${message}`, data ?? '');
  }
}

export const logger = new Logger();
