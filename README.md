# BIHK-BOT

Bot de WhatsApp para grupos y chats privados. Corre 24/7 en Termux (Android) con comandos que empiezan con `/`.

![Versión](https://img.shields.io/github/v/tag/imnotalexuno-maker/BIHK-BOT?label=versi%C3%B3n)
![Node](https://img.shields.io/badge/Node-%E2%89%A518-339933)
![Licencia](https://img.shields.io/badge/licencia-MIT-blue)

## Instalación

Instala Termux desde Google Play o F-Droid. Para el arranque automático, instala también Termux:Boot desde la misma fuente.

```bash
termux-setup-storage
```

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

`npm start` abre el asistente: elige **QR** o **código de 8 dígitos** y escribe tu número. Después vincula el bot en WhatsApp, en **Dispositivos vinculados**.

Si `git clone` pide usuario y contraseña, el repositorio es privado.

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

## 24/7

`npm start` mantiene el bot encendido: si se cae, lo reinicia. Los registros quedan en `logs/bot.log`.

```bash
npm run status
```

```bash
npm stop
```

Quita la optimización de batería de Termux y de Termux:Boot en Android.

Para cambiar de cuenta, borra la sesión y vuelve a vincular:

```bash
rm -rf session
```

```bash
npm start
```

## Problemas comunes

- **`bash install.sh` dice que falta algo:** instala lo que indica con `pkg install`.
- **`npm install` falla:** ejecuta `pkg install -y python make clang` y repite `bash install.sh`.
- **El bot no arranca solo al reiniciar:** revisa que Termux:Boot esté instalado desde la misma fuente que Termux, y ábrelo una vez.

## Documentación

- [Registro de cambios](CHANGELOG.md)
- [Seguridad](SECURITY.md)
- [Contribuir](CONTRIBUTING.md)

## Licencia

[MIT](LICENSE)
