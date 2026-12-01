#!/data/data/com.termux/files/usr/bin/bash
# Instalador de BIHK-BOT para Termux
set -e
cd "$(dirname "$0")"

echo "==> Actualizando paquetes"
pkg update -y && pkg upgrade -y

echo "==> Instalando Node.js, ffmpeg y git"
pkg install -y nodejs ffmpeg git

echo "==> Instalando dependencias"
npm install --omit=dev

echo "==> Instalando PM2 (mantiene el bot 24/7)"
npm install -g pm2

[ -f .env ] || { cp .env.example .env; chmod 600 .env; }
mkdir -p session data && chmod 700 session data

echo ""
echo "Listo. Siguientes pasos:"
echo "  1) nano .env                 (pon BOT_PHONE)"
echo "  2) node index.js             (vincula con el código y luego Ctrl+C)"
echo "  3) termux-wake-lock && pm2 start index.js --name bihk-bot && pm2 save"
