import 'dotenv/config';
import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  Browsers
} from '@whiskeysockets/baileys';
import pino from 'pino';
import { loadCommands, handleMessage } from './lib/handler.js';
import { load as loadConfig } from './lib/config.js';

const logger = pino({ level: 'silent' });
const PHONE = (process.env.BOT_PHONE || '').replace(/\D/g, '');

loadConfig();
await loadCommands();

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./session');
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    auth: state,
    logger,
    printQRInTerminal: false,
    browser: Browsers.ubuntu('Chrome'),
    markOnlineOnConnect: false
  });

  sock.ev.on('creds.update', saveCreds);

  // Vinculación con código (sin QR, ideal para Termux)
  if (!sock.authState.creds.registered) {
    if (!PHONE) {
      console.error('Define BOT_PHONE en .env (código de país, sin +).');
      process.exit(1);
    }
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(PHONE);
        console.log(`\nCódigo de vinculación: ${code}`);
        console.log('WhatsApp > Dispositivos vinculados > Vincular con número de teléfono\n');
      } catch (e) {
        console.error('No se pudo generar el código:', e.message);
      }
    }, 3000);
  }

  sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
    if (connection === 'open') console.log('BIHK-BOT conectado');
    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode;
      if (code === DisconnectReason.loggedOut) {
        // Exit 0: el watchdog sabe que no debe reiniciar con una sesión inválida
        console.log('Sesión cerrada desde WhatsApp. Borra ./session y vuelve a vincular.');
        process.exit(0);
      }
      console.log('Reconectando en 5 s...');
      setTimeout(start, 5000);
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return;
    for (const m of messages) {
      try {
        await handleMessage(sock, m);
      } catch (e) {
        console.error('Error en mensaje:', e.message);
      }
    }
  });
}

process.on('unhandledRejection', (e) => console.error('Rechazo no manejado:', e?.message || e));
process.on('uncaughtException', (e) => console.error('Excepción:', e?.message || e));

start();
