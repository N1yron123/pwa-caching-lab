# DevPulse — PWA Caching Lab

Практическая работа №4.6: Progressive Web App, Web App Manifest, Service Worker и стратегии Cache-First, Network-First, Stale-While-Revalidate.

## Запуск

```bash
npm install
npm run dev
```

Откройте http://localhost:3000. Service Worker работает на localhost без HTTPS.

## Проверка

1. DevTools → Application → Manifest — проверьте название и иконки.
2. Application → Service Workers — проверьте активный `/sw.js`.
3. Application → Cache Storage — проверьте `devpulse-static-v1` и `devpulse-runtime-v1`.
4. Network → Offline — перезагрузите страницу. Главная и сохранённые API-данные должны остаться доступными.
5. Откройте `/unknown-page` в Offline — должна появиться `offline.html`.

## Стратегии

- **Cache-First:** App Shell и статические ресурсы.
- **Network-First:** `/api/news`, с fallback на последнюю сохранённую версию.
- **Stale-While-Revalidate:** `/api/tips`, мгновенный кэшированный ответ с обновлением в фоне.

## Версионирование

Измените `CACHE_VERSION` в `public/sw.js` (например, на `v2`) и перезагрузите страницу. При активации новый Service Worker удалит кэши предыдущих версий.

## Структура

- `server.js` — Express и API.
- `public/` — PWA-интерфейс, манифест, Service Worker и иконки.
- `docs/` — место для скриншотов отчёта.

`node_modules/` исключён через `.gitignore`.