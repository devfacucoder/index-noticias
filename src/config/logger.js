import pino from 'pino';

// Configuración del logger con Pino
const isProduction = process.env.NODE_ENV === 'production';

const loggerOptions = {
  level: process.env.LOG_LEVEL || 'info',
};

if (!isProduction) {
  loggerOptions.transport = {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
    },
  };
}

const logger = pino(loggerOptions);

export default logger;