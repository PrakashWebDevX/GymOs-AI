const levels = { error: 0, warn: 1, info: 2, debug: 3 };
const current = levels[process.env.LOG_LEVEL || 'info'] ?? 2;

const fmt = (lvl, msg, meta) =>
  `[${new Date().toISOString()}] ${lvl.toUpperCase().padEnd(5)} ${msg}${meta ? ' ' + JSON.stringify(meta) : ''}`;

export const logger = {
  error: (msg, meta) => current >= 0 && console.error(fmt('error', msg, meta)),
  warn:  (msg, meta) => current >= 1 && console.warn(fmt('warn',  msg, meta)),
  info:  (msg, meta) => current >= 2 && console.log(fmt('info',   msg, meta)),
  debug: (msg, meta) => current >= 3 && console.log(fmt('debug',  msg, meta)),
};
