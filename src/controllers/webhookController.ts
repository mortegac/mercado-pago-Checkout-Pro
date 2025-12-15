import { Request, Response } from 'express';
import { Payment } from 'mercadopago';
import client from '../config/mercadopago.js';

const payment = new Payment(client);

export const handleWebhook = async (req: Request, res: Response): Promise<void> => {
  try {
    const { type, data } = req.body;

    console.log('📨 Webhook recibido:', { type, data });

    // Mercado Pago envía diferentes tipos de notificaciones
    if (type === 'payment') {
      const paymentId = data.id;

      if (!paymentId) {
        res.status(400).json({ error: 'Payment ID no proporcionado' });
        return;
      }

      // Obtener información del pago
      const paymentInfo = await payment.get({ id: paymentId });

      console.log('💳 Información del pago:', {
        id: paymentInfo.id,
        status: paymentInfo.status,
        status_detail: paymentInfo.status_detail,
        transaction_amount: paymentInfo.transaction_amount,
        external_reference: paymentInfo.external_reference,
      });

      // Aquí puedes actualizar tu base de datos, enviar emails, etc.
      // según el estado del pago
      switch (paymentInfo.status) {
        case 'approved':
          console.log('✅ Pago aprobado');
          // Actualizar orden como pagada
          break;
        case 'rejected':
          console.log('❌ Pago rechazado');
          // Actualizar orden como rechazada
          break;
        case 'pending':
          console.log('⏳ Pago pendiente');
          // Actualizar orden como pendiente
          break;
        case 'refunded':
          console.log('↩️ Pago reembolsado');
          // Actualizar orden como reembolsada
          break;
        case 'cancelled':
          console.log('🚫 Pago cancelado');
          // Actualizar orden como cancelada
          break;
        default:
          console.log(`⚠️ Estado desconocido: ${paymentInfo.status}`);
      }

      // Responder a Mercado Pago con 200 OK
      res.status(200).json({ received: true });
    } else {
      // Otros tipos de notificaciones (merchant_order, etc.)
      console.log('📋 Notificación de tipo:', type);
      res.status(200).json({ received: true });
    }
  } catch (error) {
    console.error('❌ Error procesando webhook:', error);
    res.status(500).json({
      error: 'Error procesando webhook',
      message: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
};

