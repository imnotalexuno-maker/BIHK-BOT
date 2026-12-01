# Política de seguridad

## Versiones compatibles

| Versión | Soporte |
|---|---|
| 2.2.x | Sí |
| 2.0.x y 2.1.x | No |

## Reportar una vulnerabilidad

No abras un issue público. Usa **Security → Report a vulnerability** en GitHub (aviso de seguridad privado). Incluye:

- Qué comando o archivo está afectado.
- Cómo reproducirlo.
- Qué impacto tiene.

Respondemos en un plazo de 7 días. No incluyas números de teléfono reales, `.env` ni contenido de `session/` en el reporte.

## Datos que maneja el bot

- `session/`: credenciales de la cuenta de WhatsApp. Es la parte más sensible. No la subas a ningún lado.
- `data/config.json`: prefijo y números de admins.
- `logs/bot.log`: registro de arranque, caídas y errores.
- `.env`: número del bot.

## Servicios externos

Algunos comandos envían el texto que escribe el usuario a terceros:

- `/clima` → wttr.in
- `/cripto` → api.coingecko.com
- `/traducir` → api.mymemory.translated.net
- `/qr` → api.qrserver.com
- `/chiste` → icanhazdadjoke.com
- `/wiki` → es.wikipedia.org

No envíes información privada a estos comandos.

## Medidas del proyecto

- Secretos y sesión fuera de git (`.gitignore`).
- Sin puertos abiertos; solo conexiones salientes por HTTPS.
- Lista permitida de hosts para las APIs, con timeout y límite de tamaño.
- Sin ejecución de texto del usuario en una shell.
- Anti-spam por usuario y comandos de admin validados por número.
- Dependencias revisadas con Dependabot y `npm audit` en CI.
