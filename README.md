<div align="center">

# 🤖 BIHK-BOT

**Bot de WhatsApp para grupos y chats privados, hecho para correr desde tu celular con Termux**

![Node](https://img.shields.io/badge/Node-%E2%89%A518-339933?logo=nodedotjs&logoColor=white)
![Termux](https://img.shields.io/badge/Termux-Android-3DDC84?logo=android&logoColor=white)
![Baileys](https://img.shields.io/badge/Baileys-6.7-25D366?logo=whatsapp&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)
![Sin puertos](https://img.shields.io/badge/Puertos-cerrados-critical)

</div>

---

## ✨ Qué hace

- 🧰 **Utilidades:** clima, criptomonedas, traducción, Wikipedia, códigos QR
- 🎨 **Stickers:** de imagen o de video (animado)
- 🎮 **Diversión:** dados, moneda, bola mágica, chistes
- 👥 **Grupos:** tagall, hidetag, expulsar, agregar, dar o quitar admin, abrir/cerrar grupo, antilink
- 🛡️ **Admins:** dueño principal + admins extra, prefijo configurable, estado del bot
- 🔐 **Seguro:** sin puertos abiertos, secretos fuera de git, anti-spam

---

## 📲 Instalación paso a paso (Termux)

**Termux** es una terminal Linux con **shell (bash)** que corre en Android sin root. Desde ahí se instalan Node.js, ffmpeg y todo lo que necesita el bot. Es una de las apps más usadas para correr bots en el celular, con más de 10 M de descargas en Google Play.

### 1️⃣ Instala Termux

Puedes instalarlo desde **Google Play** o desde **F-Droid**: https://f-droid.org

> ⚠️ Usa la misma fuente para Termux y sus complementos (como **Termux:Boot**). Si mezclas Play Store con F-Droid, Android rechaza la instalación porque la firma no coincide.

### 2️⃣ Permiso de almacenamiento

```bash
termux-setup-storage
```

Acepta el permiso en el diálogo.

### 3️⃣ Actualiza e instala lo necesario

```bash
pkg update -y && pkg upgrade -y
pkg install -y git nodejs ffmpeg
```

### 4️⃣ Clona el repositorio

```bash
git clone https://github.com/imnotalexuno-maker/BIHK-BOT.git
cd BIHK-BOT
```

### 5️⃣ Instala y configura

```bash
npm install
cp .env.example .env
nano .env
```

En `BOT_PHONE` pon el número **del bot**, con código de país y sin `+`. Ejemplo: `5215512345678`.
Guarda con `Ctrl + O`, `Enter`, y sal con `Ctrl + X`.

### 6️⃣ Enciende y vincula

```bash
npm start
```

Aparecerá un código de 8 caracteres. En WhatsApp del bot:
**Ajustes → Dispositivos vinculados → Vincular con número de teléfono** → escribe el código.

Cuando salga `BIHK-BOT conectado ✅`, ya responde. Para detenerlo: `Ctrl + C`.

### 7️⃣ Déjalo encendido 24/7

```bash
npm i -g pm2
termux-wake-lock
pm2 start index.js --name bihk-bot
pm2 save
```

Ver logs: `pm2 logs bihk-bot`

**Arrancar solo al reiniciar el celular:** instala **Termux:Boot** (desde la misma fuente que Termux), ábrelo una vez y ejecuta:

```bash
mkdir -p ~/.termux/boot
printf '#!/data/data/com.termux/files/usr/bin/sh\ntermux-wake-lock\npm2 resurrect\n' > ~/.termux/boot/bihk.sh
chmod +x ~/.termux/boot/bihk.sh
```

Y quita la optimización de batería de Termux en los ajustes de Android.

> ⚡ **Atajo:** `bash install.sh` hace los pasos 3, 5 y 7 de una vez.

---

## 🧭 Uso

Los comandos empiezan con `/`. Escribe `/menu` para ver la lista completa.

Cambia el prefijo cuando quieras: `/prefix !` → ahora usas `!menu`.

---

## 📜 Comandos

<details>
<summary><b>🧰 General</b></summary>

| Comando | Qué hace |
|---|---|
| `/menu` | Lista de comandos |
| `/ping` | Comprueba que responde |
| `/id` | Muestra el ID del chat y tu número |
| `/clima <ciudad>` | Clima actual |
| `/cripto [id]` | Precio en USD y MXN (ej. `bitcoin`) |
| `/traducir <de> <a> <texto>` | Traduce (ej. `/traducir es en Hola`) |
| `/wiki <tema>` | Resumen de Wikipedia en español |
| `/qr <texto>` | Código QR |

</details>

<details>
<summary><b>🎮 Diversión</b></summary>

| Comando | Qué hace |
|---|---|
| `/dado [caras]` | Tira un dado |
| `/moneda` | Cara o cruz |
| `/pregunta <pregunta>` | Bola mágica |
| `/chiste` | Chiste aleatorio (en inglés) |
| `/encuesta <pregunta> \| op1 \| op2` | Encuesta de WhatsApp |

</details>

<details>
<summary><b>🎨 Stickers</b></summary>

| Comando | Qué hace |
|---|---|
| `/sticker` | Imagen → sticker (en el pie o respondiendo a la imagen) |
| `/sticker-audio` | Video → sticker animado (máx. 8 s, sin audio) |

</details>

<details>
<summary><b>👥 Grupos</b> (el bot debe ser admin en la mayoría)</summary>

| Comando | Quién puede | Qué hace |
|---|---|---|
| `/ginfo` | Todos | Info del grupo |
| `/tagall [mensaje]` | Admins del grupo | Menciona a todos |
| `/hidetag <texto>` | Admins del grupo | Notifica a todos sin mostrar menciones |
| `/kick @usuario` | Admins del grupo | Expulsa a un miembro |
| `/add <número>` | Admins del grupo | Agrega por número |
| `/promote @usuario` | Admins del grupo | Da admin |
| `/demote @usuario` | Admins del grupo | Quita admin |
| `/grupo abrir\|cerrar` | Admins del grupo | Todos escriben / solo admins |
| `/link` | Admins del grupo | Enlace de invitación |
| `/antilink on\|off` | Admins del grupo | Borra enlaces de grupos de no-admins |

</details>

<details>
<summary><b>🛡️ Admin del bot</b></summary>

| Comando | Quién puede | Qué hace |
|---|---|---|
| `/prefix [nuevo]` | Admins | Ver o cambiar el prefijo |
| `/status` | Admins | Uptime, RAM y versión |
| `/admin add\|del\|list` | Solo dueño | Gestionar admins extra |

</details>

---

## 👑 Roles

- **Dueño (admin principal):** la cuenta vinculada con `BOT_PHONE`. Sus comandos funcionan en grupos y en su chat consigo mismo.
- **Admins extra:** el dueño los agrega con `/admin add <número o @tag>`.

---

## 🛡️ Seguridad

- 🔑 **Secretos fuera del código:** `.env` está en `.gitignore`. Solo se sube `.env.example`.
- 📁 **`session/` nunca se sube:** tiene las credenciales de la cuenta. Si se filtra, cierra sesión desde WhatsApp → Dispositivos vinculados.
- 🚪 **Sin puertos abiertos:** el bot solo hace conexiones salientes.
- 🌐 **APIs con lista blanca:** solo llama a hosts permitidos, por HTTPS, con timeout y tamaño máximo.
- 🧱 **Sin shell:** ffmpeg recibe argumentos en lista; el texto del usuario nunca se ejecuta.
- 🚦 **Anti-spam:** 5 comandos cada 10 s por usuario (el dueño está exento).
- 🔗 **Antilink:** borra enlaces de grupos de no-admins si el bot es admin.
- 🧹 **Temporales:** los archivos de conversión se borran al terminar.
- 🔄 **Dependencias:** revisa con `npm audit`.

---

## 🎨 Notas de stickers

El formato de sticker de WhatsApp (WebP) no lleva audio, así que `/sticker-audio` conserva la animación y quita el sonido.

---

## 🧩 Crear un comando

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
    await ctx.reply('¡Hola! 👋');
  }
};
```

Luego reinicia con `pm2 restart bihk-bot`.

---

## 📄 Licencia

MIT
