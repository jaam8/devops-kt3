# devops-kt3

[![CI/CD](https://github.com/jaam8/devops-kt3/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/jaam8/devops-kt3/actions/workflows/ci-cd.yml)

Node.js-приложение с CI/CD-пайплайном на GitHub Actions.

## Маршруты

| Метод | Путь      | Ответ                    |
|-------|-----------|--------------------------|
| GET   | `/`       | `KT3 App`                |
| GET   | `/health` | `{ "status": "ok" }`     |

## Команды

```bash
npm ci
npm run lint
npm test
npm start
```

## Pipeline (`.github/workflows/ci-cd.yml`)

`lint` → `test` (сервисный контейнер postgres:16-alpine) → `build-and-push`
(только push в `main`, образ в `ghcr.io/<owner>/<repo>` с тегами `latest` и SHA коммита).
