export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

import { format } from 'node:util';

interface Logger {
  debug(message: string, ...args: unknown[]): void;
  info(message: string, ...args: unknown[]): void;
  warn(message: string, ...args: unknown[]): void;
  error(message: string, ...args: unknown[]): void;
}

class ConsoleLogger implements Logger {
  private level: LogLevel;

  private readonly levels: Record<LogLevel, number> = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
  };

  constructor(level: LogLevel = 'info') {
    this.level = level;
  }

  private shouldLog(level: LogLevel): boolean {
    return this.levels[level] >= this.levels[this.level];
  }

  private formatMessage(level: LogLevel, message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
  }

  private writeStderr(level: LogLevel, message: string, ...args: unknown[]): void {
    const formatted = format(this.formatMessage(level, message), ...args);
    process.stderr.write(`${formatted}\n`);
  }

  debug(message: string, ...args: unknown[]): void {
    if (this.shouldLog('debug')) {
      this.writeStderr('debug', message, ...args);
    }
  }

  info(message: string, ...args: unknown[]): void {
    if (this.shouldLog('info')) {
      this.writeStderr('info', message, ...args);
    }
  }

  warn(message: string, ...args: unknown[]): void {
    if (this.shouldLog('warn')) {
      this.writeStderr('warn', message, ...args);
    }
  }

  error(message: string, ...args: unknown[]): void {
    if (this.shouldLog('error')) {
      this.writeStderr('error', message, ...args);
    }
  }
}

let loggerInstance: ConsoleLogger | null = null;

export function createLogger(level: LogLevel = 'info'): Logger {
  if (!loggerInstance) {
    loggerInstance = new ConsoleLogger(level);
  } else {
    // Update level if logger already exists
    loggerInstance = new ConsoleLogger(level);
  }
  return loggerInstance;
}

export function getLogger(): Logger {
  if (!loggerInstance) {
    loggerInstance = new ConsoleLogger('info');
  }
  return loggerInstance;
}

export { Logger };
