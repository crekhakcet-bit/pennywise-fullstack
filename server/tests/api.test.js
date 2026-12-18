const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

process.env.JWT_SECRET = 'test_jwt_secret_for_pennywise';

const app = require('../server');
const generateToken = require('../utils/generateToken');
const DEFAULT_CATEGORIES = require('../utils/defaultCategories');

let server;
let baseUrl;

describe('Pennywise Backend API & Utilities', () => {
  before(async () => {
    await new Promise((resolve) => {
      server = http.createServer(app);
      server.listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it('GET /api/health returns 200 and API status', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.message, 'Pennywise API is running');
  });

  it('GET /api/transactions without token returns 401', async () => {
    const res = await fetch(`${baseUrl}/api/transactions`);
    assert.equal(res.status, 401);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it('GET /api/categories without token returns 401', async () => {
    const res = await fetch(`${baseUrl}/api/categories`);
    assert.equal(res.status, 401);
  });

  it('GET /api/unknown-route returns 404', async () => {
    const res = await fetch(`${baseUrl}/api/unknown-route`);
    assert.equal(res.status, 404);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it('generateToken creates a valid JWT string', () => {
    const token = generateToken('507f1f77bcf86cd799439011');
    assert.equal(typeof token, 'string');
    assert.equal(token.split('.').length, 3);
  });

  it('DEFAULT_CATEGORIES includes both income and expense defaults', () => {
    const income = DEFAULT_CATEGORIES.filter((c) => c.type === 'income');
    const expense = DEFAULT_CATEGORIES.filter((c) => c.type === 'expense');
    assert.ok(income.length >= 4);
    assert.ok(expense.length >= 6);
  });
});
