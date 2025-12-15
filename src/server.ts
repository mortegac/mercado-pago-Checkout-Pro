import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Obtener el directorio actual en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cargar variables de entorno desde la raíz del proyecto
// Intenta primero con .env, luego con env como fallback
const rootDir = join(__dirname, '..');
const envPath = join(rootDir, '.env');
const envPathAlt = join(rootDir, 'env');

const result = dotenv.config({ path: envPath });
if (result.error) {
  // Si no encuentra .env, intenta con env
  dotenv.config({ path: envPathAlt });
}

import { createPreference } from './controllers/paymentController.js';
import { handleWebhook } from './controllers/webhookController.js';
import { handleSuccess, handleFailure, handlePending } from './controllers/returnController.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor funcionando correctamente' });
});

// API Routes - deben estar antes del middleware estático
app.post('/api/create-preference', createPreference);

// Manejo de GET en /api/create-preference (para mostrar error amigable)
app.get('/api/create-preference', (req, res) => {
  res.status(405).json({
    error: 'Method Not Allowed',
    message: 'Este endpoint solo acepta peticiones POST. Use POST para crear una preferencia de pago.',
    hint: 'Este endpoint debe ser llamado desde el frontend usando fetch() con method: "POST"',
    allowedMethods: ['POST'],
  });
});

// Endpoint para recibir notificaciones webhook
app.post('/webhook', handleWebhook);

// Endpoints de retorno
app.get('/success', handleSuccess);
app.get('/failure', handleFailure);
app.get('/pending', handlePending);

// Middleware estático - debe estar después de las rutas de API
app.use(express.static('public'));

// Manejo de rutas no encontradas (debe estar al final)
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `La ruta ${req.method} ${req.path} no existe`,
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📝 Asegúrate de configurar tus credenciales en el archivo .env`);
});

