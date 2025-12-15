# 🚀 Guía Rápida: Configurar MCP Server de Mercado Pago en Cursor

## ⚠️ Error: "La aplicación no está preparada para conectarse a Mercado Pago"

Si ves este error, sigue estos pasos **en orden**:

## Paso 1: Crear el archivo mcp.json

1. **Crea el archivo** `.cursor/mcp.json` en la raíz de tu proyecto (o en tu directorio home)

2. **Copia este contenido**:

```json
{
  "mcpServers": {
    "mercadopago-mcp-server-prod": {
      "url": "https://mcp.mercadopago.com/mcp",
      "headers": {
        "Authorization": "Bearer TU_ACCESS_TOKEN_DE_PRODUCCION_AQUI"
      }
    }
  }
}
```

## Paso 2: Obtener tu Access Token de PRODUCCIÓN

1. Ve a: [https://www.mercadopago.com/developers/panel/app](https://www.mercadopago.com/developers/panel/app)
2. Selecciona tu aplicación
3. Ve a **"Credenciales"**
4. Copia el **Access Token de PRODUCCIÓN** (no el de Test)
   - Debe comenzar con `APP_USR-`
   - Es un string muy largo

## Paso 3: Reemplazar el token en mcp.json

1. Abre el archivo `.cursor/mcp.json`
2. Reemplaza `TU_ACCESS_TOKEN_DE_PRODUCCION_AQUI` con tu token real
3. **IMPORTANTE**: Mantén el formato exacto:
   ```json
   "Authorization": "Bearer APP_USR-tu-token-aqui"
   ```
   - Debe tener `Bearer ` (con espacio)
   - Sin comillas extra
   - Sin espacios al inicio o final del token

## Paso 4: Verificar que tu aplicación esté lista

1. En el Panel de Desarrolladores, verifica que:
   - ✅ Tu aplicación esté **activa** (no en borrador)
   - ✅ Tenga todos los datos completos
   - ✅ Tenga permisos habilitados

2. **Si tu cuenta tiene acceso beta al MCP Server**:
   - Busca en la configuración de tu aplicación
   - Habilita "MCP Server" o "Asistentes" si está disponible
   - Acepta los términos

## Paso 5: Reiniciar Cursor

1. **Guarda** el archivo `mcp.json`
2. **Cierra completamente Cursor** (no solo la ventana, cierra la aplicación)
3. **Vuelve a abrir Cursor**
4. Prueba con un prompt como: "Busca en la documentación de Mercado Pago sobre Checkout Pro"

## 🔍 Verificar que funciona

Si después de estos pasos sigue sin funcionar:

1. **Verifica el formato del JSON**:
   ```bash
   cat .cursor/mcp.json | python3 -m json.tool
   ```
   Si hay errores de sintaxis, corrígelos.

2. **Verifica que el token funciona**:
   ```bash
   curl -X GET "https://api.mercadopago.com/v1/payment_methods" \
     -H "Authorization: Bearer TU_TOKEN_AQUI"
   ```
   Si recibes una lista de métodos de pago, el token es válido.

3. **Revisa los logs de Cursor**:
   - Abre la consola de desarrollador en Cursor
   - Busca errores relacionados con MCP o Mercado Pago

## 📝 Ejemplo de archivo mcp.json correcto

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

## ⚠️ Notas Importantes

- El MCP Server puede estar en **beta** y no estar disponible para todas las cuentas
- Si tu cuenta no tiene acceso al MCP Server, contacta al soporte de Mercado Pago
- **Nunca** compartas tu Access Token públicamente
- El archivo `mcp.json` está en `.gitignore` para proteger tu token

## 🆘 Si nada funciona

1. Verifica que tu cuenta de Mercado Pago esté completamente verificada
2. Contacta al soporte de Mercado Pago mencionando que quieres usar el MCP Server
3. Verifica que estés usando la última versión de Cursor

