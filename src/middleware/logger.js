const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(__dirname, '..', '..', 'logs');
const LOG_FILE = path.join(LOG_DIR, 'api.log');

if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

/**
 * Temel Logger Middleware
 * Her isteğin method, endpoint ve zaman damgasını konsola ve dosyaya yazar.
 */
function logger(req, res, next) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const endpoint = req.originalUrl;
  const line = `[${timestamp}] ${method} ${endpoint}`;

  console.log(line);
  fs.appendFileSync(LOG_FILE, `${line}\n`, 'utf8');

  next();
}

module.exports = logger;
