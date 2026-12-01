# BIHK-BOT

Bot de WhatsApp para grupos y chats privados. Corre en Termux (Android), 24/7, con comandos que empiezan con `/`.

![Node](https://img.shields.io/badge/Node-%E2%89%A518-339933?logo=nodedotjs&logoColor=white)
![Termux](https://img.shields.io/badge/Termux-Android-3DDC84?logo=android&logoColor=white)
![CI](https://github.com/imnotalexuno-maker/BIHK-BOT/actions/workflows/ci.yml/badge.svg)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## Instalación en Termux

Termux es una terminal Linux (shell bash) para Android. No necesita root.

Instálalo desde Google Play o F-Droid. Si usarás arranque automático, instala **Termux:Boot** desde la misma fuente.

**1. Permiso de almacenamiento**

```bash
termux-setup-storage
```

**2. Actualizar paquetes**

```bash
pkg update -y && pkg upgrade -y
```

**3. Descargar el bot**

```bash
git clone https://github.com/imnotalexuno-maker/BIHK-BOT.git
```

```bash
cd BIHK-BOT
```

**4. Instalar**

```bash
bash install.sh
```

Este paso instala Node.js, ffmpeg y las dependencias, crea `.env` y configura el arranque automático.

Si aparece `(Y/I/N/O/D/Z) [default=N]`, escribe `y` y pulsa Enter.

**5. Poner tu número**

```bash
nano .env
```

En `BOT_PHONE` escribe el número **del bot**, con código de país y sin `+`. Ejemplo: `5215512345678`.

Para guardar en nano: `Ctrl + O`, `Enter`, luego `Ctrl + X`.

**6. Iniciar y vincular**

```bash
npm start
```

Aparecerá un código de 8 caracteres. En WhatsApp del bot ve a **Dispositivos vinculados → Vincular con número de teléfono** y escríbelo.

Cuando aparezca `BIHK-BOT conectado`, el bot ya responde. Déjalo corriendo; no cierres Termux. Si instalaste Termux:Boot, el bot también arranca solo al encender el celular.

---

## 24/7

El bot corre con un supervisor (`watchdog.js`) que:

- Reinicia el bot si se cae, con espera creciente hasta 60 s.
- Evita que Android duerma Termux con `termux-wake-lock`.
- Guarda registros en `logs/bot.log`, con rotación al llegar a 2 MB.
- Impide que corran dos copias a la vez.

Comandos:

```bash
npm run status
```

```bash
npm stop
```

```bash
npm start
```

Quita la optimización de batería de Termux y de Termux:Boot en los ajustes de Android para que no se cierren.

---

## Problemas comunes

- **`git clone` pide `Username` y `Password`:** el repositorio es privado. Pulsa `Ctrl + C`. Para clonarlo sin contraseña, el dueño debe hacerlo público en **Settings → General → Danger Zone → Change visibility → Public**.
- **`No command 3. found`:** copiaste un título junto con el comando. Copia solo lo que está dentro de los bloques de código.
- **`bash install.sh` falla en `npm install`:** instala herramientas de compilación con `pkg install python make clang` y vuelve a correr `bash install.sh`.
- **`pkg` es lento o falla:** cambia de servidor con `termux-change-repo` y repite `pkg update -y`.
- **Pide vincular otra vez:** se cerró la sesión desde WhatsApp. Borra la sesión y vuelve a vincular:

```bash
rm -rf session
```

```bash
npm start
```

- **El bot no arranca solo al reiniciar:** revisa que instalaste Termux:Boot desde la misma fuente que Termux y que abriste la app una vez.

---

## Uso

Los comandos empiezan con `/`. Escribe `/menu` para ver la lista.

Para cambiar el prefijo: `/prefix !` (después usas `!menu`).

---

## Comandos

### General

| Comando | Qué hace |
|---|---|
| `/menu` | Lista de comandos |
| `/ping` | Comprueba que responde |
| `/id` | Muestra el ID del chat y tu número |
| `/clima <ciudad>` | Clima actual |
| `/cripto [id]` | Precio en USD y MXN, por ejemplo `bitcoin` |
| `/traducir <de> <a> <texto>` | Traduce, por ejemplo `/traducir es en Hola` |
| `/wiki <tema>` | Resumen de Wikipedia en español |
| `/qr <texto>` | Código QR |

### Diversión

| Comando | Qué hace |
|---|---|
| `/dado [caras]` | Tira un dado |
| `/moneda` | Cara o cruz |
| `/pregunta <pregunta>` | Bola mágica |
| `/chiste` | Chiste aleatorio, en inglés |
| `/encuesta <pregunta> \| op1 \| op2` | Encuesta de WhatsApp |

### Stickers

| Comando | Qué hace |
|---|---|
| `/sticker` | Imagen a sticker. Envíala con el comando en el pie, o responde a una imagen |
| `/sticker-audio` | Video a sticker animado, y su audio como nota de voz (máx. 8 s) |

WhatsApp no tiene una forma pública de crear un sticker con sonido desde un bot, por eso el audio se envía aparte.

### Grupos

Los comandos de admin del grupo requieren que quien los usa sea admin, y que el bot también sea admin.

| Comando | Quién puede | Qué hace |
|---|---|---|
| `/ginfo` | Todos | Información del grupo |
| `/tagall [mensaje]` | Admin del grupo | Menciona a todos |
| `/hidetag <texto>` | Admin del grupo | Notifica a todos sin mostrar menciones |
| `/kick @usuario` | Admin del grupo | Expulsa a un miembro |
| `/add <número>` | Admin del grupo | Agrega por número |
| `/promote @usuario` | Admin del grupo | Da admin |
| `/demote @usuario` | Admin del grupo | Quita admin |
| `/grupo abrir\|cerrar` | Admin del grupo | Todos escriben, o solo admins |
| `/link` | Admin del grupo | Enlace de invitación |
| `/antilink on\|off` | Admin del grupo | Borra enlaces de grupos enviados por no admins |

### Admin del bot

| Comando | Quién puede | Qué hace |
|---|---|---|
| `/prefix [nuevo]` | Admins del bot | Ver o cambiar el prefijo |
| `/status` | Admins del bot | Uptime, RAM y versión |
| `/admin add\|del\|list` | Solo el dueño | Gestionar admins extra |

---

## Roles

- **Dueño (admin principal):** la cuenta vinculada con `BOT_PHONE`. Sus comandos funcionan en grupos y en su chat consigo mismo.
- **Admins extra:** el dueño los agrega con `/admin add <número o @tag>`.

---

## Estructura

```
BIHK-BOT/
├── index.js          Conexión a WhatsApp y manejo de mensajes
├── watchdog.js       Supervisor 24/7: reinicios y logs
├── install.sh        Instalación y arranque automático en Termux
├── commands/         Un archivo por comando
├── lib/              Configuración, seguridad, grupos, HTTP y media
├── scripts/check.js  Revisión de sintaxis
├── test/             Pruebas
└── .github/          CI y Dependabot
```

---

## Seguridad

Ver [SECURITY.md](SECURITY.md) para reportar vulnerabilidades y para saber qué datos maneja el bot.

Resumen:

- `.env`, `session/`, `data/` y `logs/` están en `.gitignore`.
- El bot no abre puertos; solo hace conexiones salientes.
- Las APIs están en una lista permitida, solo por HTTPS, con timeout y tamaño máximo.
- Sin ejecución de texto del usuario en una shell.
- Anti-spam: 5 comandos cada 10 segundos por usuario. El dueño está exento.

---

## Desarrollo

```bash
npm run dev
```

```bash
npm run check
```

```bash
npm test
```

Para crear un comando nuevo, revisa [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Licencia

MIT. Ver [LICENSE](LICENSE).
