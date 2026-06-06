const fs = require('fs');
const path = require('path');
const { logger } = require('../utils/logger');

async function globalTeardown() {
  logger.info('Global teardown started');

  const authDir = path.join(__dirname, '../playwright/.auth');
  if (fs.existsSync(authDir)) {
    fs.rmSync(authDir, { recursive: true, force: true });
    logger.info('Cleaned up auth storage state');
  }

  logger.info('Global teardown completed');
}

module.exports = globalTeardown;
