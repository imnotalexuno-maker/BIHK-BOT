# BIHK-BOT

Bot de WhatsApp para grupos y chats privados. Corre en Termux (Android) con comandos que empiezan con `/`.

![Node](https://img.shields.io/badge/Node-%E2%89%A518-339933?logo=nodedotjs&logoColor=white)
![Termux](https://img.shields.io/badge/Termux-Android-3DDC84?logo=android&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## Instalación en Termux

Termux es una terminal Linux (shell bash) para Android. No necesita root.

Instálalo desde Google Play o F-Droid. Si usas **Termux:Boot**, instálalo desde la misma fuente que Termux.

### 1. Permiso de almacenamiento

```bash
termux-setup-storage
```

### 2. Actualizar paquetes

```bash
pkg update
```

```bash
pkg upgrade
```

### 3. Instalar herramientas

```bash
pkg install git
```

```bash
pkg install nodejs
```

```bash
pkg install ffmpeg
```

### 4. Descargar el bot

```bash
cd ~
```

```bash
git clone https://github.com/imnotalexuno-maker/BIHK-BOT.git
```

```bash
cd BIHK-BOT
```

### 5. Instalar dependencias

```bash
npm install
```

Si `npm install` falla por compilación, instala las herramientas de compilación y repite el paso:

```bash
pkg install python make clang
```

```bash
npm install
```

### 6. Configurar el número

```bash
cp .env.example .env
```

```bash
nano .env
```

En `BOT_PHONE` escribe el número **del bot**, con código de país y sin `+`. Ejemplo: `5215512345678`.

Para guardar en nano: `Ctrl + O`, `Enter`, luego `Ctrl + X`.

### 7. Iniciar y vincular

```bash
npm start
```

Aparecerá un código de 8 caracteres. En WhatsApp del bot ve a **Dispositivos vinculados → Vincular con número de teléfono** y escríbelo.

Cuando salga `BIHK-BOT conectado`, el bot ya responde. Para detenerlo, presiona `Ctrl + C`.

### 8. Dejarlo encendido 24/7

```bash
npm install -g pm2
```

```bash
termux-wake-lock
```

```bash
pm2 start index.js --name bihk-bot
```

```bash
pm2 save
```

Ver logs:

```bash
pm2 logs bihk-bot
```

**Arrancar solo al reiniciar el celular:** instala Termux:Boot, ábrelo una vez y crea el script:

```bash
mkdir -p ~/.termux/boot
```

```bash
nano ~/.termux/boot/bihk.sh
```

Dentro del archivo pon estas dos líneas:

```bash
termux-wake-lock
pm2 resurrect
```

Guarda y dale permiso de ejecución:

```bash
chmod +x ~/.termux/boot/bihk.sh
```

En los ajustes de Android, quita la optimización de batería a Termux y a Termux:Boot.

---

## Problemas comunes

- **Pide `Username` y `Password` al hacer `git clone`:** el repositorio es privado. Pulsa `Ctrl + C`. Para clonarlo sin contraseña, el dueño debe hacerlo público en GitHub: **Settings → General → Danger Zone → Change visibility → Public**.
- **Aparece `No command 3. found`:** copiaste un título del README junto con el comando. Copia solo lo que está dentro de los bloques de código, sin los números ni los títulos (`### 3. ...`).
- **Se queda pegado:** pulsa `Ctrl + C` para cancelar y vuelve a escribir el comando.
- **`pkg` es lento o falla:** cambia de servidor con `termux-change-repo` y vuelve a intentar `pkg update`.
- **`npm install` falla:** usa los comandos del paso 5.
- **El código de vinculación no aparece:** revisa que `BOT_PHONE` esté bien escrito en `.env`.
- **Se desvinculó o pide vincular otra vez:** borra la carpeta de sesión y repite el paso 7:

```bash
rm -rf session
```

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

### Grupos

Los comandos marcados con admin del grupo requieren que quien los usa sea admin, y que el bot también sea admin.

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

## Stickers con audio

WhatsApp no tiene una forma pública de crear un sticker con sonido desde un bot. Por eso `/sticker-audio` envía dos mensajes: el sticker animado, sin sonido, y el audio del video como nota de voz.

---

## Seguridad

- `.env` está en `.gitignore`. Solo se sube `.env.example`.
- La carpeta `session/` tiene las credenciales de la cuenta. Nunca la subas. Si se filtra, cierra sesión desde WhatsApp en Dispositivos vinculados.
- El bot no abre puertos. Solo hace conexiones salientes.
- Las APIs están en una lista permitida, solo por HTTPS, con timeout y tamaño máximo.
- ffmpeg recibe argumentos en lista. El texto de los usuarios nunca se ejecuta en una shell.
- Anti-spam: 5 comandos cada 10 segundos por usuario. El dueño está exento.
- Los archivos temporales se borran al terminar.
- Revisa dependencias con `npm audit`.

---

## Crear un comando

Crea `commands/nombre.js`:

```js
export default {
  name: 'hola',
  desc: 'Saluda',
  // admin: true,       // solo admins del bot
  // principal: true,   // solo el dueño
  // group: true,       // solo en grupos
  // groupAdmin: true,  // solo admins del grupo (el bot también debe serlo)
  async run(ctx) {
    await ctx.reply('¡Hola!');
  }
};
```

Después reinicia con `pm2 restart bihk-bot`.

---

## Licencia

MIT
