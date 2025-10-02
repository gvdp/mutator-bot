import pino from 'pino';

export const logger = (serviceName: string) => {
  const logger = pino({
    level: process.env.PINO_LOG_LEVEL || 'debug',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
      },
    },
  });
  return logger.child({ service: serviceName });
};
