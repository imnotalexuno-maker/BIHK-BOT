# Changelog

## 2.2.0

- Arranque 24/7 integrado con `watchdog.js`: reinicia el bot con espera creciente y guarda logs con rotación.
- `npm start`, `npm stop` y `npm run status` reemplazan a pm2.
- `install.sh` instala dependencias y configura el arranque automático con Termux:Boot.
- `/sticker-audio` envía el sticker animado y su audio como nota de voz.
- Pruebas (`npm test`), revisión de sintaxis (`npm run check`) y CI en GitHub Actions.
- Dependabot, LICENSE, SECURITY.md y .gitattributes para scripts LF.

## 2.1.0

- Comandos de grupo: tagall, hidetag, kick, add, promote, demote, grupo, link, ginfo.
- Antilink por grupo.
- Comandos de diversión: dado, moneda, pregunta, encuesta, id.

## 2.0.0

- Reescritura minimalista con admins, prefijo configurable y stickers.
