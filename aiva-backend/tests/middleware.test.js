const test = require('node:test');
const assert = require('node:assert/strict');
const securityHeaders = require('../middleware/security');
const { createRateLimiter } = require('../middleware/rateLimit');

function createMockRes() {
  const headers = {};
  return {
    statusCode: 200,
    body: null,
    headers,
    setHeader(name, value) {
      headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

test('securityHeaders sets standard protective HTTP headers and calls next()', () => {
  const res = createMockRes();
  let nextCalled = false;

  securityHeaders({}, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
  assert.equal(res.headers['X-Content-Type-Options'], 'nosniff');
  assert.equal(res.headers['X-Frame-Options'], 'DENY');
  assert.equal(res.headers['Referrer-Policy'], 'strict-origin-when-cross-origin');
  assert.equal(res.headers['X-XSS-Protection'], '0');
  assert.ok(res.headers['Permissions-Policy']);
});

test('createRateLimiter allows requests up to max and blocks excess with 429', () => {
  const limiter = createRateLimiter({
    windowMs: 60_000,
    max: 2,
    message: 'Rate limit exceeded.',
  });

  const req = { ip: '10.0.0.1' };

  // Request 1 — allowed
  const res1 = createMockRes();
  let next1 = false;
  limiter(req, res1, () => { next1 = true; });
  assert.equal(next1, true);
  assert.equal(res1.headers['RateLimit-Remaining'], '1');

  // Request 2 — allowed
  const res2 = createMockRes();
  let next2 = false;
  limiter(req, res2, () => { next2 = true; });
  assert.equal(next2, true);
  assert.equal(res2.headers['RateLimit-Remaining'], '0');

  // Request 3 — blocked with 429
  const res3 = createMockRes();
  let next3 = false;
  limiter(req, res3, () => { next3 = true; });
  assert.equal(next3, false);
  assert.equal(res3.statusCode, 429);
  assert.equal(res3.body.message, 'Rate limit exceeded.');
  assert.ok(res3.headers['Retry-After']);
});

test('createRateLimiter tracks limits independently per IP address', () => {
  const limiter = createRateLimiter({ windowMs: 60_000, max: 1 });

  const resA1 = createMockRes();
  limiter({ ip: '192.168.1.10' }, resA1, () => {});

  const resA2 = createMockRes();
  limiter({ ip: '192.168.1.10' }, resA2, () => {});
  assert.equal(resA2.statusCode, 429);

  // Different user IP should still succeed
  const resB1 = createMockRes();
  let nextB = false;
  limiter({ ip: '192.168.1.11' }, resB1, () => { nextB = true; });
  assert.equal(nextB, true);
  assert.equal(resB1.statusCode, 200);
});
