import { Request, Response } from 'express';
import { preference } from '../config/mercadopago.js';

interface CreatePreferenceRequest {
  title?: string;
  description?: string;
  quantity?: number;
  price?: number;
  currency?: string;
}

export const createPreference = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, quantity, price, currency } = req.body as CreatePreferenceRequest;

    // Valores por defecto
    const itemTitle = title || 'Producto de ejemplo';
    const itemDescription = description || 'Descripción del producto';
    const itemQuantity = quantity || 1;
    const itemPrice = price || 100;
    const itemCurrency = currency || 'ARS';

    const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
    
    // Construir URLs de retorno - asegurarse de que sean absolutas
    const successUrl = process.env.SUCCESS_URL || `${baseUrl}/success`;
    const failureUrl = process.env.FAILURE_URL || `${baseUrl}/failure`;
    const pendingUrl = process.env.PENDING_URL || `${baseUrl}/pending`;
    const webhookUrl = process.env.WEBHOOK_URL || `${baseUrl}/webhook`;

    // Validar que successUrl esté definido (requerido para auto_return)
    if (!successUrl) {
      throw new Error('SUCCESS_URL debe estar definido cuando se usa auto_return');
    }

    // Crear preferencia de pago
    // Nota: auto_return solo funciona si las URLs son accesibles desde internet
    // Para desarrollo local, puedes omitirlo o usar ngrok
    const preferenceData: any = {
      items: [
        {
          id: `ITEM-${Date.now()}`,
          title: itemTitle,
          description: itemDescription,
          quantity: itemQuantity,
          unit_price: itemPrice,
          currency_id: itemCurrency,
        },
      ],
      back_urls: {
        success: successUrl,
        failure: failureUrl,
        pending: pendingUrl,
      },
      notification_url: webhookUrl,
      statement_descriptor: 'MI TIENDA',
      external_reference: `REF-${Date.now()}`,
    };

    // Solo agregar auto_return si la URL de success es accesible desde internet
    // (no localhost sin ngrok)
    if (successUrl && !successUrl.includes('localhost') && !successUrl.includes('127.0.0.1')) {
      preferenceData.auto_return = 'approved';
    }

    console.log('📝 Creando preferencia con URLs:', {
      success: successUrl,
      failure: failureUrl,
      pending: pendingUrl,
      webhook: webhookUrl,
    });

    const response = await preference.create({ body: preferenceData });

    res.json({
      id: response.id,
      init_point: response.init_point,
      sandbox_init_point: response.sandbox_init_point,
    });
  } catch (error) {
    console.error('Error al crear preferencia:', error);
    res.status(500).json({
      error: 'Error al crear la preferencia de pago',
      message: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
};

