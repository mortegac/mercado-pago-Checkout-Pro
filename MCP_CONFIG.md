# Configuración del MCP Server de Mercado Pago

Esta guía te ayudará a configurar correctamente el MCP Server de Mercado Pago para usarlo con Cursor u otros clientes MCP.

## 🔧 Pasos para Configurar el MCP Server

### 1. Crear/Verificar tu Aplicación en Mercado Pago

1. Ve al [Panel de Desarrolladores de Mercado Pago](https://www.mercadopago.com/developers/panel/app)
2. Inicia sesión con tu cuenta de Mercado Pago
3. Si no tienes una aplicación creada:
   - Haz clic en "Crear aplicación"
   - Completa los datos requeridos:
     - **Nombre de la aplicación**: Elige un nombre descriptivo
     - **Sitio web**: URL de tu sitio (puede ser temporal para pruebas)
     - **Descripción**: Descripción de tu aplicación
   - Acepta los términos y condiciones
   - Haz clic en "Crear aplicación"

### 2. Obtener tu Access Token

1. En el panel de desarrolladores, selecciona tu aplicación
2. Ve a la sección **"Credenciales"**
3. Copia tu **Access Token**:
   - **Access Token de Test**: Para desarrollo y pruebas
   - **Access Token de Producción**: Solo para producción

⚠️ **IMPORTANTE PARA MCP SERVER**: 
- El MCP Server de Mercado Pago **requiere el Access Token de PRODUCCIÓN** (no el de Test)
- El token debe comenzar con `APP_USR-` (producción) o `TEST-` (test)
- Asegúrate de que tu aplicación esté completamente configurada y activa

### 3. Verificar Permisos de la Aplicación

Asegúrate de que tu aplicación tenga los siguientes permisos habilitados:

- ✅ **Lectura de información de pagos**
- ✅ **Escritura de preferencias de pago**
- ✅ **Lectura de información de preferencias**

Estos permisos generalmente vienen habilitados por defecto, pero verifica en la configuración de tu aplicación.

### 4. Configurar el MCP Server en Cursor

1. **Ubicación del archivo de configuración**:
   - En Cursor, el archivo de configuración MCP está en: `.cursor/mcp.json`
   - Si no existe, créalo en la raíz de tu proyecto o en tu directorio home

2. **Agrega la configuración del MCP Server**:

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

3. **Reemplaza `TU_ACCESS_TOKEN_AQUI`** con tu Access Token real (sin los símbolos `<` y `>`)

**Ejemplo completo**:

```json
{
  "mcpServers": {
    "mercadopago-mcp-server-prod": {
      "url": "https://mcp.mercadopago.com/mcp",
      "headers": {
        "Authorization": "Bearer APP_USR-3054535800052803-121419-a5a8de0e6e657100dc3f800f64cd1983-2513908344"
      }
    }
  }
}
```

### 5. Configuración Alternativa (si usas variables de entorno)

Si prefieres no hardcodear el token, puedes usar variables de entorno:

```json
{
  "mcpServers": {
    "mercadopago-mcp-server-prod": {
      "url": "https://mcp.mercadopago.com/mcp",
      "headers": {
        "Authorization": "Bearer ${MP_ACCESS_TOKEN}"
      }
    }
  }
}
```

Y asegúrate de tener `MP_ACCESS_TOKEN` en tu archivo `.env`.

### 6. Reiniciar Cursor

Después de configurar el MCP Server:

1. **Guarda el archivo** `mcp.json`
2. **Reinicia Cursor** completamente (cierra y vuelve a abrir)
3. Esto permitirá que Cursor cargue la nueva configuración

### 7. Verificar la Conexión

Para verificar que el MCP Server está funcionando correctamente, prueba con un prompt como:

```
Busca en la documentación de Mercado Pago cómo integrar Checkout Pro
```

O:

```
¿Cuáles son las tarjetas de prueba disponibles para Chile en el sandbox de Mercado Pago?
```

## 🔍 Solución de Problemas

### Error: "La aplicación no está preparada para conectarse a Mercado Pago"

Este error específico indica que **tu aplicación en Mercado Pago no está habilitada para usar el MCP Server**. Sigue estos pasos:

#### 🔴 Solución Principal: Habilitar MCP Server en tu Aplicación

1. **Ve al Panel de Desarrolladores**:
   - [https://www.mercadopago.com/developers/panel/app](https://www.mercadopago.com/developers/panel/app)
   - Selecciona tu aplicación

2. **Verifica el estado de tu aplicación**:
   - La aplicación debe estar **activa** (no en borrador)
   - Debe tener todos los datos completos (nombre, sitio web, descripción)

3. **Habilita el MCP Server** (si está disponible):
   - Busca en la configuración de tu aplicación una sección sobre **"MCP Server"**, **"Asistentes"** o **"IA"**
   - Si existe, actívala y acepta los términos
   - **Nota**: El MCP Server puede estar en beta y no estar disponible para todas las cuentas

4. **Usa Access Token de PRODUCCIÓN**:
   - El MCP Server generalmente requiere el **Access Token de Producción** (no el de Test)
   - Ve a "Credenciales" → Copia el **Access Token de Producción**
   - Debe comenzar con `APP_USR-`

5. **Verifica permisos**:
   - Asegúrate de que tu aplicación tenga permisos para:
     - Leer información de pagos
     - Crear preferencias de pago
     - Acceder a la documentación

#### Otras causas posibles:

1. **Access Token inválido o expirado**:
   - Verifica que estés usando el Access Token correcto
   - Asegúrate de copiar el token completo (son strings largos)
   - Verifica que no haya espacios extra al inicio o final

2. **Formato del token incorrecto en mcp.json**:
   - El header debe ser exactamente: `"Authorization": "Bearer TU_TOKEN_AQUI"`
   - Debe incluir el espacio después de `Bearer`
   - No debe tener comillas extra ni caracteres especiales

3. **URL del MCP Server incorrecta**:
   - Verifica que la URL sea exactamente: `https://mcp.mercadopago.com/mcp`
   - No debe tener trailing slash (`/` al final)

4. **Archivo mcp.json no encontrado o mal ubicado**:
   - El archivo debe estar en `.cursor/mcp.json` (en tu proyecto o directorio home)
   - Verifica que el archivo tenga la estructura JSON correcta
   - Asegúrate de que Cursor tenga permisos para leer el archivo

### Verificar tu Access Token

Puedes verificar que tu Access Token funciona haciendo una petición de prueba:

```bash
curl -X GET "https://api.mercadopago.com/v1/payment_methods" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN_AQUI"
```

Si el token es válido, deberías recibir una lista de métodos de pago.

## 📚 Recursos Adicionales

- [Documentación oficial del MCP Server de Mercado Pago](https://www.mercadopago.com.ar/developers/es/docs/mcp-server/overview)
- [Panel de Desarrolladores](https://www.mercadopago.com/developers/panel/app)
- [Documentación de la API de Mercado Pago](https://www.mercadopago.com/developers/es/reference)

## ⚠️ Notas de Seguridad

- **Nunca** compartas tu Access Token públicamente
- **No** commitees el archivo `mcp.json` con tu token real al repositorio
- Usa el Access Token de **Test** para desarrollo
- Usa el Access Token de **Producción** solo en entornos seguros

## 🔄 Actualizar el Token

Si necesitas actualizar tu Access Token:

1. Ve al panel de desarrolladores
2. Genera un nuevo Access Token si es necesario
3. Actualiza el archivo `mcp.json` con el nuevo token
4. Reinicia Cursor

