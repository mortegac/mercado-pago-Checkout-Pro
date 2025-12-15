import { MercadoPagoConfig, Preference } from 'mercadopago';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Obtener el directorio actual en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cargar variables de entorno desde la raíz del proyecto
// Intenta primero con .env, luego con env como fallback
const rootDir = join(__dirname, '../..');
const envPath = join(rootDir, '.env');
const envPathAlt = join(rootDir, 'env');

const result = dotenv.config({ path: envPath });
if (result.error) {
  // Si no encuentra .env, intenta con env
  dotenv.config({ path: envPathAlt });
}

// Validar que MP_ACCESS_TOKEN esté configurado
const accessToken = process.env.MP_ACCESS_TOKEN;

if (!accessToken) {
  console.error('❌ Error: MP_ACCESS_TOKEN no está configurado en las variables de entorno');
  console.error('📝 Por favor, crea un archivo .env en la raíz del proyecto con tu Access Token');
  console.error('📝 Puedes copiar el archivo env.example y renombrarlo a .env');
  throw new Error('MP_ACCESS_TOKEN no está configurado. Verifica tu archivo .env');
}

// Configurar cliente de Mercado Pago
const client = new MercadoPagoConfig({
  accessToken: accessToken,
  options: {
    timeout: 5000,
    idempotencyKey: 'abc',
  },
});

export const preference = new Preference(client);

export default client;

