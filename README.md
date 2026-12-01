# BIHK-BOT

Bot de WhatsApp minimalista para Termux. Comandos con prefijo, APIs públicas y sin puertos abiertos.

## Instalar

```bash
pkg install -y git
git clone https://github.com/imnotalexuno-maker/BIHK-BOT.git
cd BIHK-BOT
bash install.sh
nano .env                # BOT_PHONE
node index.js            # muestra un código; vincúlalo en WhatsApp y luego Ctrl+C
pm2 start index.js --name bihk-bot && pm2 save
```

En WhatsApp: **Dispositivos vinculados → Vincular con número de teléfono**.

## Comandos

| Comando | Uso | Quién |
|---|---|---|
| `/menu` | Lista de comandos | Todos |
| `/ping` | Comprueba que responde | Todos |
| `/clima <ciudad>` | Clima actual | Todos |
| `/cripto [id]` | Precio en USD y MXN | Todos |
| `/chiste` | Chiste aleatorio (en inglés) | Todos |
| `/traducir <de> <a> <texto>` | Traducción | Todos |
| `/wiki <tema>` | Resumen de Wikipedia | Todos |
| `/qr <texto>` | Código QR | Todos |
| `/sticker` | Imagen → sticker | Todos |
| `/sticker-audio` | Video → sticker animado (máx 8 s) | Todos |
| `/prefix [nuevo]` | Ver o cambiar el prefijo | Admin |
| `/status` | Uptime, RAM, versión | Admin |
| `/admin add\|del\|list` | Gestionar admins | Solo dueño |

Para crear un sticker: envía el video o imagen con el comando en el pie, o responde a un video/imagen con el comando.

## Admins

- **Dueño (admin principal):** la cuenta vinculada con `BOT_PHONE`. Sus comandos funcionan en grupos y en su chat consigo mismo.
- **Admins extra:** los agrega el dueño con `/admin add <número o @tag>`. Se guardan en `data/config.json`.

## Notas sobre stickers

- Los stickers de WhatsApp son WebP, y ese formato no lleva pista de audio. `/sticker-audio` conserva la animación y quita el sonido.
- Si WhatsApp usa otro formato para stickers con audio, el cambio va en `lib/media.js` (`videoToSticker`).

## Seguridad

- Secretos fuera del código: `.env` está ignorado por git.
- `session/` contiene las credenciales de la cuenta. Nunca la subas. Si se filtra, cierra sesión desde WhatsApp → Dispositivos vinculados.
- Sin puertos abiertos: el bot solo hace conexiones salientes.
- Comandos de admin validados por número; los demás no responden.
- Anti-spam: 5 comandos cada 10 s por usuario (el dueño está exento).
- Entradas saneadas y con largo máximo; nunca se ejecuta texto del usuario en una shell.
- HTTP solo a una lista de hosts permitidos, por HTTPS, con timeout y tamaño máximo.
- ffmpeg se ejecuta con argumentos en lista (sin shell) y con timeout.
- Archivos temporales se borran siempre al terminar.
- Mantén dependencias al día con `npm audit`.

## Crear un comando

Crea `commands/nombre.js`:

```js
export default {
  name: 'hola',
  desc: 'Saluda',
  // admin: true,      // solo admins
  // principal: true,  // solo el dueño
  async run(ctx) {
    await ctx.reply('¡Hola! 👋');
  }
};
```

Reinicia con `pm2 restart bihk-bot`.

## Licencia

MIT
