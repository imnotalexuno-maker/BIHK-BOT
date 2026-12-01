#!/data/data/com.termux/files/usr/bin/bash
# BIHK-BOT: instalación y arranque automático en Termux.
set -e

REPO="$(cd "$(dirname "$0")" && pwd)"
cd "$REPO"

echo "[1/4] Instalando Node.js, ffmpeg y git..."
pkg install -y nodejs ffmpeg git

echo "[2/4] Instalando dependencias del bot..."
npm install --omit=dev

echo "[3/4] Preparando configuración..."
[ -f .env ] || cp .env.example .env
chmod 600 .env
mkdir -p session data logs
chmod 700 session data logs

echo "[4/4] Configurando arranque automático (requiere Termux:Boot)..."
BOOT_DIR="$HOME/.termux/boot"
mkdir -p "$BOOT_DIR"
cat > "$BOOT_DIR/bihk-bot.sh" <<EOF
#!/data/data/com.termux/files/usr/bin/sh
termux-wake-lock
cd "$REPO" && nohup node watchdog.js start >/dev/null 2>&1 &
EOF
chmod +x "$BOOT_DIR/bihk-bot.sh"

echo ""
echo "Instalación lista."
echo "1) Edita tu número:   nano .env   (BOT_PHONE)"
echo "2) Inicia el bot:     npm start"
