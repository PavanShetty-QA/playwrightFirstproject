require('dotenv').config();

const ENV = process.env.ENV || 'staging';

const environments = {
  staging: {
    baseURL: 'https://www.saucedemo.com',
    timeout: 30000,
  },
};

const config = environments[ENV] || environments.staging;

module.exports = {
  ENV,
  baseURL: process.env.BASE_URL || config.baseURL,
  timeout: Number(process.env.TIMEOUT) || config.timeout,
};
