# WhatsApp Wrapped 2026

A mobile-friendly, browser-local recap for exported WhatsApp `.txt` conversations. Supports individual and group chat exports.

## Privacy
The selected file is read with the browser File API and analysed in memory. No chat content is sent to a server, database or AI API. The app has no login and requires no API key.

## Run locally

```bash
npm.cmd install
npm.cmd run dev
```

Open http://localhost:3000. On macOS/Linux use `npm install` and `npm run dev`.

## Deploy
Import this GitHub repository into Vercel. Framework preset: Next.js. No environment variables are required.

## Notes
The parser recognises common WhatsApp numeric date exports and counts messages dated in 2026. Date ordering is inferred for common day/month and month/day cases; unusual locale formats may need parser support. Deleted messages and system events are not counted as ordinary messages. Text statistics are simple frequency counts, not AI-generated personality claims.
