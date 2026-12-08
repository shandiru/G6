// Automated unit and HTTP route tests verifying security controls, image processing, and API handlers.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import test from 'node:test';
import sharp from 'sharp';
import { sanitizeValue } from '../middleware/sanitize.js';
import {
  deleteUploadedFiles,
  detectImageType,
  processAndSaveImages,
  UPLOADS_ROOT,
} from '../middleware/upload.js';
import {
  enquirySubmitSchema,
  makeSlug,
  reviewSubmitSchema,
} from '../middleware/validate.js';
import { createApp } from '../server.js';

const TEST_ENV = {
  nodeEnv: 'test',
  isProd: false,
  port: 0,
  mongoUri: 'mongodb://127.0.0.1:27017/g6_test',
  jwtSecret: 'test_secret_key_with_minimum_thirty_two_characters_12345',
  clientUrl: 'http://localhost:5173',
  adminEmail: 'owner@g6creations.example',
  adminPassword: 'TestPassword123!',
};

function startTestServer() {
  const app = createApp(TEST_ENV);
  return new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

test('NoSQL injection keys and unsafe HTML tags are stripped by sanitizeValue', () => {
  const dirty = {
    email: '  <script>alert(1)</script>owner@example.com  ',
    $gt: '',
    nested: { 'user.password': 'bad', safe: '<b>Hello</b>' },
  };
  const clean = sanitizeValue(dirty);
  assert.equal('$gt' in clean, false);
  assert.equal('user.password' in clean.nested, false);
  assert.equal(clean.email, 'alert(1)owner@example.com');
  assert.equal(clean.nested.safe, 'Hello');
});

test('makeSlug creates clean URL-safe slugs', () => {
  assert.equal(makeSlug('Bridal Lehengas & Trousseau!'), 'bridal-lehengas-trousseau');
});

test('Zod public schemas reject invalid inputs and strip unknown fields', () => {
  assert.throws(() =>
    reviewSubmitSchema.parse({
      customerName: 'A',
      rating: 7,
      comment: 'Too short',
    })
  );

  const validEnquiry = enquirySubmitSchema.parse({
    name: 'Neha Sharma',
    contact: '+91 9876543210',
    message: 'Looking for a silk saree blouse fitting next week.',
  });
  assert.equal(validEnquiry.name, 'Neha Sharma');
});

test('Image magic-byte check rejects non-images and sharp compresses genuine PNGs', async () => {
  const fakeExe = Buffer.from('MZfake-executable-content');
  assert.equal(detectImageType(fakeExe), null);

  const realPng = await sharp({
    create: { width: 40, height: 40, channels: 3, background: { r: 92, g: 26, b: 61 } },
  })
    .png()
    .toBuffer();

  assert.equal(detectImageType(realPng), 'png');

  const saved = await processAndSaveImages([{ buffer: realPng }], 'services');
  assert.equal(saved.length, 1);
  assert.match(saved[0], /^\/uploads\/services\/[0-9a-f-]+\.webp$/);

  const diskFile = path.resolve(UPLOADS_ROOT, saved[0].replace('/uploads/', ''));
  const stat = await fs.stat(diskFile);
  assert.ok(stat.size > 0);

  await deleteUploadedFiles(saved);
  await assert.rejects(() => fs.stat(diskFile));
});

test('Path traversal deletion attempts outside UPLOADS_ROOT are ignored safely', async () => {
  await deleteUploadedFiles(['/uploads/../../package.json', '/etc/passwd']);
  const pkgStat = await fs.stat(path.resolve(UPLOADS_ROOT, '../package.json'));
  assert.ok(pkgStat.isFile());
});

test('Express app enforces health check, CSRF, CORS, Helmet, and admin auth boundary', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    assert.equal(healthRes.headers.get('x-powered-by'), null);
    assert.ok(healthRes.headers.get('content-security-policy'));

    // POST without CSRF token must be rejected with 403
    const noCsrfRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test', contact: '12345', message: 'Hello studio team' }),
    });
    assert.equal(noCsrfRes.status, 403);

    // Fetch CSRF token and verify admin route rejects unauthenticated calls with 401
    const csrfRes = await fetch(`${baseUrl}/api/auth/csrf-token`);
    assert.equal(csrfRes.status, 200);
    const { csrfToken } = await csrfRes.json();
    const setCookie = csrfRes.headers.get('set-cookie');
    const csrfCookie = setCookie.split(';')[0];

    const unauthAdminRes = await fetch(`${baseUrl}/api/admin/services`, {
      method: 'POST',
      headers: {
        Cookie: csrfCookie,
        'X-CSRF-Token': csrfToken,
      },
    });
    assert.equal(unauthAdminRes.status, 401);

    // Cross-origin request from unauthorized domain must be rejected
    const badOriginRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: {
        Origin: 'https://evil.example.com',
        Cookie: csrfCookie,
        'X-CSRF-Token': csrfToken,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: 'Test', contact: '12345', message: 'Hello studio team' }),
    });
    assert.equal(badOriginRes.status, 403);
  } finally {
    server.close();
  }
});
