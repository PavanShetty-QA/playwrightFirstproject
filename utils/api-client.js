const { baseURL } = require('../config/environment');
const { logger } = require('./logger');

class ApiClient {
  constructor(request) {
    this.request = request;
    this.baseURL = baseURL;
  }

  async get(endpoint, options = {}) {
    logger.debug(`GET ${this.baseURL}${endpoint}`);
    return this.request.get(`${this.baseURL}${endpoint}`, options);
  }

  async post(endpoint, data = {}, options = {}) {
    logger.debug(`POST ${this.baseURL}${endpoint}`);
    return this.request.post(`${this.baseURL}${endpoint}`, { data, ...options });
  }

  async put(endpoint, data = {}, options = {}) {
    logger.debug(`PUT ${this.baseURL}${endpoint}`);
    return this.request.put(`${this.baseURL}${endpoint}`, { data, ...options });
  }

  async delete(endpoint, options = {}) {
    logger.debug(`DELETE ${this.baseURL}${endpoint}`);
    return this.request.delete(`${this.baseURL}${endpoint}`, options);
  }
}

module.exports = { ApiClient };
