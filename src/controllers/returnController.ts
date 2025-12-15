import { Request, Response } from 'express';

export const handleSuccess = (req: Request, res: Response): void => {
  const { payment_id, status, external_reference } = req.query;

  console.log('✅ Retorno exitoso:', { payment_id, status, external_reference });

  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Pago Exitoso</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .container {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          text-align: center;
          max-width: 500px;
        }
        h1 { color: #10b981; margin-bottom: 1rem; }
        .info { background: #f3f4f6; padding: 1rem; border-radius: 8px; margin: 1rem 0; }
        .btn { 
          display: inline-block;
          margin-top: 1rem;
          padding: 0.75rem 1.5rem;
          background: #667eea;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          transition: background 0.3s;
        }
        .btn:hover { background: #5568d3; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>✅ Pago Exitoso</h1>
        <p>Tu pago ha sido procesado correctamente.</p>
        <div class="info">
          <p><strong>Payment ID:</strong> ${payment_id || 'N/A'}</p>
          <p><strong>Estado:</strong> ${status || 'N/A'}</p>
          <p><strong>Referencia:</strong> ${external_reference || 'N/A'}</p>
        </div>
        <a href="/" class="btn">Volver al inicio</a>
      </div>
    </body>
    </html>
  `);
};

export const handleFailure = (req: Request, res: Response): void => {
  const { payment_id, status, external_reference } = req.query;

  console.log('❌ Retorno fallido:', { payment_id, status, external_reference });

  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Pago Fallido</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        }
        .container {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          text-align: center;
          max-width: 500px;
        }
        h1 { color: #ef4444; margin-bottom: 1rem; }
        .info { background: #f3f4f6; padding: 1rem; border-radius: 8px; margin: 1rem 0; }
        .btn { 
          display: inline-block;
          margin-top: 1rem;
          padding: 0.75rem 1.5rem;
          background: #f5576c;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          transition: background 0.3s;
        }
        .btn:hover { background: #e0485c; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>❌ Pago Fallido</h1>
        <p>No se pudo procesar tu pago. Por favor, intenta nuevamente.</p>
        <div class="info">
          <p><strong>Payment ID:</strong> ${payment_id || 'N/A'}</p>
          <p><strong>Estado:</strong> ${status || 'N/A'}</p>
          <p><strong>Referencia:</strong> ${external_reference || 'N/A'}</p>
        </div>
        <a href="/" class="btn">Intentar nuevamente</a>
      </div>
    </body>
    </html>
  `);
};

export const handlePending = (req: Request, res: Response): void => {
  const { payment_id, status, external_reference } = req.query;

  console.log('⏳ Retorno pendiente:', { payment_id, status, external_reference });

  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Pago Pendiente</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #fad961 0%, #f76b1c 100%);
        }
        .container {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          text-align: center;
          max-width: 500px;
        }
        h1 { color: #f59e0b; margin-bottom: 1rem; }
        .info { background: #f3f4f6; padding: 1rem; border-radius: 8px; margin: 1rem 0; }
        .btn { 
          display: inline-block;
          margin-top: 1rem;
          padding: 0.75rem 1.5rem;
          background: #f59e0b;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          transition: background 0.3s;
        }
        .btn:hover { background: #d97706; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>⏳ Pago Pendiente</h1>
        <p>Tu pago está siendo procesado. Te notificaremos cuando se complete.</p>
        <div class="info">
          <p><strong>Payment ID:</strong> ${payment_id || 'N/A'}</p>
          <p><strong>Estado:</strong> ${status || 'N/A'}</p>
          <p><strong>Referencia:</strong> ${external_reference || 'N/A'}</p>
        </div>
        <a href="/" class="btn">Volver al inicio</a>
      </div>
    </body>
    </html>
  `);
};

