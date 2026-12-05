'use strict';

const request = require('supertest');
const { createApp } = require('../src/app');

describe('routes', () => {
  const app = createApp();

  test('GET / returns "KT3 App"', async () => {
    const res = await request(app).get('/');

    expect(res.status).toBe(200);
    expect(res.text).toBe('Broken App');
  });

  test('GET /health returns {"status":"ok"}', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('unknown route returns 404', async () => {
    const res = await request(app).get('/nope');

    expect(res.status).toBe(404);
  });
});
