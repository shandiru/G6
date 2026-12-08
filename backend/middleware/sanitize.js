// Blocks NoSQL operator injection keys and strips unsafe HTML tags from request inputs.
function cleanString(value) {
  return value.replace(/<[^>]*>/g, '').trim();
}

export function sanitizeValue(input) {
  if (typeof input === 'string') {
    return cleanString(input);
  }
  if (Array.isArray(input)) {
    return input.map(sanitizeValue);
  }
  if (input && typeof input === 'object') {
    const cleanObj = {};
    for (const [key, val] of Object.entries(input)) {
      if (key.startsWith('$') || key.includes('.')) {
        continue;
      }
      cleanObj[key] = sanitizeValue(val);
    }
    return cleanObj;
  }
  return input;
}

export function sanitizeMiddleware(req, _res, next) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    req.body = sanitizeValue(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeValue(req.query);
  }
  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeValue(req.params);
  }
  next();
}
