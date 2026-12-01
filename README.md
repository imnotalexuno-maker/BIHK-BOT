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

Entra a la carpeta del bot y ejecuta:

```bash
cd ~/BIHK-BOT
```

```bash
npm run update
```

La actualización:

- Respalda tu sesión, `.env` y datos antes de tocar nada.
- Detiene el bot, descarga la nueva versión, instala dependencias y lo vuelve a encender.
- **No cierra la sesión**: no tienes que vincular de nuevo.
- Si algo falla, regresa a la versión anterior y reinicia el bot.

Si tienes cambios locales en archivos del proyecto, la actualización no se ejecuta. Revísalos con `git status`.

## Comandos

| Comando | Descripción |
|---|---|
| `/menu` | Lista de comandos |
| `/ping` | Comprueba que responde |
| `/id` | ID del chat y tu número |
| `/clima <ciudad>` | Clima actual |
| `/cripto [id]` | Precio en USD y MXN |
| `/traducir <de> <a> <texto>` | Traducción |
| `/wiki <tema>` | Resumen de Wikipedia |
| `/qr <texto>` | Código QR |
| `/dado [caras]` | Dado |
| `/moneda` | Cara o cruz |
| `/pregunta <texto>` | Bola mágica |
| `/chiste` | Chiste aleatorio |
| `/encuesta <pregunta> \| op1 \| op2` | Encuesta |
| `/sticker` | Imagen a sticker |
| `/sticker-audio` | Video a sticker animado y audio |
| `/ginfo` | Información del grupo |
| `/tagall [texto]` | Menciona a todos (admin del grupo) |
| `/hidetag <texto>` | Notifica sin menciones visibles (admin del grupo) |
| `/kick @usuario` | Expulsa (admin del grupo) |
| `/add <número>` | Agrega por número (admin del grupo) |
| `/promote @usuario` | Da admin (admin del grupo) |
| `/demote @usuario` | Quita admin (admin del grupo) |
| `/grupo abrir\|cerrar` | Abre o cierra el grupo (admin del grupo) |
| `/link` | Enlace de invitación (admin del grupo) |
| `/antilink on\|off` | Borra enlaces de grupos (admin del grupo) |
| `/prefix [nuevo]` | Ver o cambiar el prefijo (admin del bot) |
| `/status` | Estado del bot (admin del bot) |
| `/admin add\|del\|list` | Admins extra (solo el dueño) |

El dueño es la cuenta vinculada al bot. Los admins extra se agregan con `/admin add`.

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
| `bash install.sh` dice que falta algo | Instala lo que indica con `pkg install -y git nodejs ffmpeg` |
| `npm install` falla | Ejecuta `pkg install -y python make clang` y repite `bash install.sh` |
| `npm run update` dice que hay cambios locales | Revisa con `git status`. No edites archivos del proyecto |
| `npm start` pide vincular otra vez | Se cerró la sesión en WhatsApp. Ejecuta `rm -rf session` y luego `npm start` |
| El bot no arranca solo al reiniciar | Instala Termux:Boot desde la misma fuente que Termux y ábrelo una vez |
| La terminal no responde | Pulsa `Ctrl + C` y repite el comando |

## Documentación

- [Registro de cambios](CHANGELOG.md)
- [Seguridad](SECURITY.md)
- [Contribuir](CONTRIBUTING.md)

## Licencia

[MIT](LICENSE)
