const LOG_LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };
const currentLevel = LOG_LEVELS[process.env.LOG_LEVEL || 'info'] ?? LOG_LEVELS.info;

function formatMessage(level, message) {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
}

const logger = {
  debug(message) {
    if (currentLevel <= LOG_LEVELS.debug) console.debug(formatMessage('debug', message));
  },
  info(message) {
    if (currentLevel <= LOG_LEVELS.info) console.info(formatMessage('info', message));
  },
  warn(message) {
    if (currentLevel <= LOG_LEVELS.warn) console.warn(formatMessage('warn', message));
  },
  error(message) {
    if (currentLevel <= LOG_LEVELS.error) console.error(formatMessage('error', message));
  },
  step(message) {
    logger.info(`STEP: ${message}`);
  },
};

module.exports = { logger };
