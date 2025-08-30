import pino from 'pino';

export const logger = (serviceName: string) => {
  const logger = pino({
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
      },
    },
  });
  return logger.child({ service: serviceName });
};
