# BIHK-BOT

Bot de WhatsApp para grupos y chats privados. Corre 24/7 en Termux (Android) con comandos que empiezan con `/`.

![Versión](https://img.shields.io/github/v/tag/imnotalexuno-maker/BIHK-BOT?label=versi%C3%B3n)
![Node](https://img.shields.io/badge/Node-%E2%89%A518-339933)
![Licencia](https://img.shields.io/badge/licencia-MIT-blue)

## Instalación

Instala Termux desde Google Play o F-Droid. Para el arranque automático, instala también Termux:Boot desde la misma fuente.

Pasos, en orden. Copia solo lo que está dentro de cada bloque.

```bash
termux-setup-storage
```

Si pregunta `(y/n)`, escribe `y` y pulsa Enter.

```bash
pkg update -y && pkg upgrade -y
```

```bash
pkg install -y git nodejs ffmpeg
```

```bash
git clone https://github.com/imnotalexuno-maker/BIHK-BOT.git
```

```bash
cd BIHK-BOT
```

```bash
bash install.sh
```

```bash
npm start
```

`npm start` abre un asistente: elige **1** (QR) o **2** (código de 8 dígitos), escribe tu número si eliges 2 y pulsa Enter. Después vincula el bot en WhatsApp, en **Dispositivos vinculados**.

Los avisos `npm warn allow-scripts` son normales; no son errores.

## Actualizar

```bash
cd ~/BIHK-BOT
```

```bash
npm run update
```

La actualización respalda tu sesión, `.env` y datos; detiene el bot; descarga la nueva versión y lo vuelve a encender. **No cierra la sesión**. Si algo falla, regresa a la versión anterior.

Si hay cambios locales en archivos del proyecto, no se actualiza. Revísalos con `git status`.

## Inteligencia artificial (opcional)

```bash
npm run setup:ia
```

Pega tu API key de OpenAI o Groq y elige el modelo. Después aplica el cambio:

```bash
npm stop
```

```bash
npm start
```

Usa `/ia <pregunta>`. Cada usuario puede hacer 3 consultas por minuto.

## Comandos

**Utilidades**

| Comando | Descripción |
|---|---|
| `/clima <ciudad>` | Clima actual |
| `/cripto [id]` | Precio en USD y MXN |
| `/traducir <de> <a> <texto>` | Traducción (`/traducir es en Hola`) |
| `/wiki <tema>` | Resumen de Wikipedia |
| `/qr <texto>` | Código QR |
| `/calc <expresión>` | Calculadora (`/calc 2+3*4`) |
| `/hora [zona]` | Fecha y hora (`/hora America/Bogota`) |
| `/password [longitud]` | Contraseña segura (solo en privado) |
| `/base64 enc\|dec <texto>` | Codificar o decodificar |
| `/ia <pregunta>` | Inteligencia artificial |

**Stickers**

| Comando | Descripción |
|---|---|
| `/sticker` | Imagen o video a sticker. Envíalo con el comando en el pie, o responde a uno |
| `/sticker name: Mi pack descripción: Mi nombre` | Igual, con nombre del pack y autor |
| `/sticker-audio` | Video a sticker animado, y su audio como nota de voz |
| `/toimg` | Sticker a imagen (responde a un sticker) |

**Diversión**

| Comando | Descripción |
|---|---|
| `/dado [caras]` | Dado |
| `/moneda` | Cara o cruz |
| `/pregunta <texto>` | Bola mágica |
| `/chiste` | Chiste aleatorio |
| `/encuesta <pregunta> \| op1 \| op2` | Encuesta |

**Grupos** (los marcados requieren ser admin del grupo)

| Comando | Descripción |
|---|---|
| `/ginfo` | Información del grupo |
| `/tagall [texto]` | Menciona a todos |
| `/hidetag <texto>` | Notifica sin menciones visibles |
| `/kick @usuario` | Expulsa |
| `/add <número>` | Agrega por número |
| `/promote @usuario` / `/demote @usuario` | Da o quita admin |
| `/grupo abrir\|cerrar` | Todos escriben, o solo admins |
| `/link` | Enlace de invitación |
| `/antilink on\|off` | Borra enlaces de grupos |

**Admin del bot**

| Comando | Descripción |
|---|---|
| `/menu` | Menú con banner |
| `/prefix [nuevo]` | Ver o cambiar el prefijo |
| `/status` | Estado del bot |
| `/admin add\|del\|list` | Admins extra (solo el dueño) |

El dueño es la cuenta vinculada al bot.

## Control del bot

```bash
npm run status
```

```bash
npm stop
```

```bash
npm start
```

Los registros quedan en `logs/bot.log`. Quita la optimización de batería de Termux y Termux:Boot en Android para que no se cierren.

## Problemas comunes

| Mensaje | Solución |
|---|---|
| `git clone` dice que la carpeta ya existe | Ya lo clonaste. Usa `cd ~/BIHK-BOT` y luego `npm run update` |
| `bash install.sh` dice que falta algo | Instala lo indicado con `pkg install -y git nodejs ffmpeg` |
| `npm install` falla | Ejecuta `pkg install -y python make clang` y repite `bash install.sh` |
| `npm run update` dice que hay cambios locales | Revisa con `git status`. No edites archivos del proyecto |
| `npm start` pide vincular otra vez | Se cerró la sesión en WhatsApp. Ejecuta `rm -rf session` y luego `npm start` |
| `/ia` dice que no está configurada | Ejecuta `npm run setup:ia` |
| El bot no arranca solo al reiniciar | Instala Termux:Boot desde la misma fuente que Termux y ábrelo una vez |
| La terminal no responde | Pulsa `Ctrl + C` y repite el comando |

## Documentación

- [Registro de cambios](CHANGELOG.md)
- [Seguridad](SECURITY.md)
- [Contribuir](CONTRIBUTING.md)

## Licencia

[MIT](LICENSE)
