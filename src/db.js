'use strict';

const { Client } = require('pg');

function configFromEnv(env = process.env) {
  return {
    host: env.POSTGRES_HOST,
    port: Number(env.POSTGRES_PORT) || 5432,
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    database: env.POSTGRES_DB,
    connectionTimeoutMillis: 5_000,
  };
}

async function ping(config) {
  const client = new Client(config);
  await client.connect();
  try {
    const { rows } = await client.query('SELECT 1 AS ok');
    return rows[0].ok === 1;
  } finally {
    await client.end();
  }
}

module.exports = { configFromEnv, ping };
