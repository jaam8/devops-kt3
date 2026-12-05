'use strict';

const { configFromEnv, ping } = require('../src/db');

describe('configFromEnv', () => {
  test('maps POSTGRES_* variables', () => {
    const cfg = configFromEnv({
      POSTGRES_HOST: 'db',
      POSTGRES_PORT: '5433',
      POSTGRES_USER: 'u',
      POSTGRES_PASSWORD: 'p',
      POSTGRES_DB: 'd',
    });

    expect(cfg).toMatchObject({
      host: 'db',
      port: 5433,
      user: 'u',
      password: 'p',
      database: 'd',
    });
  });

  test('defaults port to 5432', () => {
    expect(configFromEnv({}).port).toBe(5432);
  });
});

const describeWithDb = process.env.POSTGRES_HOST ? describe : describe.skip;

describeWithDb('postgres integration', () => {
  test('ping succeeds against the service container', async () => {
    await expect(ping(configFromEnv())).resolves.toBe(true);
  });
});
