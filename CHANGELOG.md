# Registro de cambios

Todas las versiones notables de BIHK-BOT se documentan aquí.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [versionado semántico](https://semver.org/lang/es/).

## [2.5.0] - 2026-12-01

### Añadido
- `/menu` con banner en video, secciones con íconos y versión.
- `/sticker` acepta imagen o video. Opciones `name:` (nombre del pack) y `descripción:` (autor), guardadas en el sticker.
- `/ia <pregunta>` con cualquier API compatible con OpenAI. Límite de 3 consultas por minuto por usuario. Configuración con `npm run setup:ia`.
- `/calc` (calculadora segura, sin eval), `/hora [zona]`, `/password [longitud]`, `/base64 enc|dec` y `/toimg`.
- Pruebas de calculadora y de metadatos de sticker.

### Cambiado
- `/sticker-audio` incluye el nombre del pack.

## [2.4.0] - 2026-12-01

### Añadido
- `npm run update`: actualiza sin cerrar sesión. Respalda sesión, `.env` y datos; detiene el bot; descarga, instala y verifica; si algo falla, vuelve a la versión anterior.
- Respaldos automáticos en `backups/` (se conservan los últimos 5).

### Cambiado
- README con instalación en orden, sección de actualización y tabla de problemas comunes.

## [2.3.0] - 2026-12-01

### Añadido
- Asistente de vinculación en `npm start`: elige QR o código de 8 dígitos y escribe el número. Ya no hace falta editar `.env`.
- Comando `npm run setup` para repetir la configuración.

### Cambiado
- `install.sh` ya no instala paquetes; valida que estén instalados.
- README reorganizado, con los comandos `pkg install` explícitos.

## [2.2.0]

### Añadido
- Arranque 24/7 integrado con `watchdog.js`: reinicia el bot con espera creciente y guarda logs con rotación.
- `npm start`, `npm stop` y `npm run status`.
- `install.sh` configura el arranque automático con Termux:Boot.
- Pruebas (`npm test`), revisión de sintaxis (`npm run check`) y CI en GitHub Actions.
- Dependabot, LICENSE, SECURITY.md, CONTRIBUTING.md y `.gitattributes`.

### Cambiado
- `/sticker-audio` envía el sticker animado y su audio como nota de voz.
- pm2 ya no es necesario.

## [2.1.0]

### Añadido
- Comandos de grupo: `/tagall`, `/hidetag`, `/kick`, `/add`, `/promote`, `/demote`, `/grupo`, `/link`, `/ginfo`.
- Antilink por grupo con `/antilink`.
- Comandos de diversión: `/dado`, `/moneda`, `/pregunta`, `/encuesta`, `/id`.

## [2.0.0]

### Añadido
- Reescritura minimalista: admin principal, admins extra, prefijo configurable y stickers.
- Comandos de admin: `/prefix`, `/status` y `/admin`.
- Comandos de utilidad: `/clima`, `/cripto`, `/chiste`, `/traducir`, `/wiki`, `/qr`, `/sticker`, `/sticker-audio`.
