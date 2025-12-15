# Integración de Mercado Pago Checkout Pro

Servidor Node.js con TypeScript para integrar Checkout Pro de Mercado Pago en tus aplicaciones.

## 📋 Requisitos Previos

1. **Cuenta de Mercado Pago**: Necesitas una cuenta en [Mercado Pago](https://www.mercadopago.com/)
2. **Aplicación creada**: Debes crear una aplicación en el [Panel de Desarrolladores](https://www.mercadopago.com/developers/panel/app)
3. **Access Token**: Obtén tu Access Token desde el panel de desarrolladores

## 🚀 Instalación

1. **Instalar dependencias**:
```bash
npm install
```

2. **Configurar variables de entorno**:
Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
# Mercado Pago Credentials
MP_ACCESS_TOKEN=TU_ACCESS_TOKEN_AQUI

# Server Configuration
PORT=3000
NODE_ENV=development

# URLs de retorno
BASE_URL=http://localhost:3000
SUCCESS_URL=http://localhost:3000/success
FAILURE_URL=http://localhost:3000/failure
PENDING_URL=http://localhost:3000/pending

# Webhook URL (para desarrollo local, usa ngrok)
WEBHOOK_URL=http://localhost:3000/webhook
```

## 🔧 Configuración

### 1. Crear una aplicación en Mercado Pago

1. Ve a [Panel de Desarrolladores](https://www.mercadopago.com/developers/panel/app)
2. Crea una nueva aplicación
3. Copia tu **Access Token** (Test o Producción)

### 2. Configurar el ambiente de desarrollo

- Usa el **Access Token de Test** para desarrollo
- El **Access Token de Producción** solo para producción

### 3. Configurar Webhooks (Notificaciones)

Para recibir notificaciones en desarrollo local:

1. **Instala ngrok**:
```bash
npm install -g ngrok
# o
brew install ngrok
```

2. **Inicia tu servidor**:
```bash
npm run dev
```

3. **En otra terminal, expone tu servidor**:
```bash
ngrok http 3000
```

4. **Copia la URL de ngrok** (ej: `https://abc123.ngrok.io`) y actualiza tu `.env`:
```env
WEBHOOK_URL=https://abc123.ngrok.io/webhook
```

5. **Configura el webhook en Mercado Pago**:
   - Ve a tu aplicación en el panel de desarrolladores
   - Configura la URL del webhook con la URL de ngrok + `/webhook`

## 🏃 Ejecutar el Proyecto

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm run build
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📡 Endpoints

### `POST /api/create-preference`
Crea una preferencia de pago.

**Body:**
```json
{
  "title": "Producto de ejemplo",
  "description": "Descripción del producto",
  "quantity": 1,
  "price": 100,
  "currency": "ARS"
}
```

**Response:**
```json
{
  "id": "1234567890",
  "init_point": "https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=...",
  "sandbox_init_point": "https://sandbox.mercadopago.com.ar/checkout/v1/redirect?pref_id=..."
}
```

### `GET /success`
Página de retorno cuando el pago es exitoso.

### `GET /failure`
Página de retorno cuando el pago falla.

### `GET /pending`
Página de retorno cuando el pago está pendiente.

### `POST /webhook`
Endpoint para recibir notificaciones de Mercado Pago sobre el estado de los pagos.

## 🧪 Probar la Integración

1. **Inicia el servidor**:
```bash
npm run dev
```

2. **Abre tu navegador** en `http://localhost:3000`

3. **Completa el formulario** y haz clic en "Pagar con Mercado Pago"

4. **Usa tarjetas de prueba** (solo funcionan en sandbox):
   
   **Para Chile (MLC):**
   - **Aprobada**: `5416 7526 0258 2580` (Mastercard, CVV: 123, Vencimiento: 11/30)
     - Nombre titular: `APRO`
     - Documento: `otro` - `123456789`
   - **Rechazada**: `5416 7526 0258 2580` (misma tarjeta)
     - Nombre titular: `OTHE`
     - Documento: `otro` - `123456789`
   - **Pendiente**: `5416 7526 0258 2580` (misma tarjeta)
     - Nombre titular: `CONT`
   
   **Otras tarjetas para Chile:**
   - Visa: `4168 8188 4444 7115` (CVV: 123)
   - American Express: `3757 781744 61804` (CVV: 1234)
   - Débito Mastercard: `5241 0198 2664 6950` (CVV: 123)
   - Débito Visa: `4023 6535 2391 4373` (CVV: 123)

   ⚠️ **IMPORTANTE**: No uses tarjetas reales en el sandbox. Solo funcionan las tarjetas de prueba.
   
   Más tarjetas de prueba por país: [Documentación de Mercado Pago](https://www.mercadopago.com/developers/es/docs/checkout-pro/testing)

## 📝 Estructura del Proyecto

```
.
├── src/
│   ├── server.ts                 # Servidor principal
│   ├── config/
│   │   └── mercadopago.ts        # Configuración de Mercado Pago
│   └── controllers/
│       ├── paymentController.ts  # Controlador para crear preferencias
│       ├── webhookController.ts  # Controlador para webhooks
│       └── returnController.ts   # Controladores para URLs de retorno
├── public/
│   └── index.html                # Frontend para probar el checkout
├── package.json
├── tsconfig.json
└── README.md
```

## 🔐 Seguridad

- **Nunca** commitees el archivo `.env` con tus credenciales reales
- Usa variables de entorno en producción
- Valida y sanitiza todos los inputs
- Implementa autenticación para endpoints sensibles en producción

## 🔌 Configuración del MCP Server

Si estás usando Cursor u otro cliente MCP y quieres integrar el MCP Server de Mercado Pago, consulta la guía completa en [MCP_CONFIG.md](./MCP_CONFIG.md).

**Configuración rápida**:
1. Crea el archivo `.cursor/mcp.json` en tu proyecto o directorio home
2. Agrega la configuración del MCP Server con tu Access Token
3. Reinicia Cursor

Ejemplo de configuración:
```json
{
  "mcpServers": {
    "mercadopago-mcp-server-prod": {
      "url": "https://mcp.mercadopago.com/mcp",
      "headers": {
        "Authorization": "Bearer TU_ACCESS_TOKEN_AQUI"
      }
    }
  }
}
```

## 📚 Recursos

- [Documentación de Checkout Pro](https://www.mercadopago.com/developers/es/docs/checkout-pro)
- [SDK de Node.js](https://github.com/mercadopago/sdk-nodejs)
- [Panel de Desarrolladores](https://www.mercadopago.com/developers/panel/app)
- [Configuración del MCP Server](./MCP_CONFIG.md)
- [Repositorio sdk-nodejs
Public](https://github.com/mercadopago/sdk-nodejs)

## 🐛 Troubleshooting

### Error: "MP_ACCESS_TOKEN no está configurado"
- Verifica que el archivo `.env` existe y contiene `MP_ACCESS_TOKEN`

### Webhook no recibe notificaciones
- Asegúrate de que ngrok está corriendo
- Verifica que la URL del webhook en Mercado Pago coincide con la de ngrok
- Revisa los logs del servidor para ver las notificaciones recibidas

### El checkout no se abre
- Verifica que estás usando `sandbox_init_point` para pruebas
- Revisa la consola del navegador para errores
- Asegúrate de que el servidor está corriendo

## 📄 Licencia

ISC

