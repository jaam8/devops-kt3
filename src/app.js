'use strict';

const express = require('express');

function createApp() {
  const app = express();

  app.disable('x-powered-by');

  app.get('/', (_req, res) => {
    res.type('text/plain').send('KT3 App');
  });

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  return app;
}

module.exports = { createApp };
