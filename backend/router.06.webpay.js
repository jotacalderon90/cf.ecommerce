import controlador from './lib/06.webpay/controller.js';

export default {
  /**
   * @swagger
   * /api/webpay/start/{order}:
   *   get:
   *     tags:
   *       - WebPay
   *     summary: servicio para cargar flujo de webpay
   *     description: servicio para cargar flujo de webpay (renderiza formulario HTML que redirige por POST a Transbank con token_ws)
   *     parameters:
   *       - in: path
   *         name: order
   *         required: true
   *         description: Orden de compra (string numérico de 14 dígitos YYYYMMDDHHMMSS)
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/webpay/start/:order')
  //@method(['get'])
  webpay_start: controlador.webpay_start,

  /**
   * @swagger
   * /api/webpay/end/{id}:
   *   get:
   *     tags:
   *       - WebPay
   *     summary: servicio de retorno de pago (GET)
   *     description: Recibe el retorno de Webpay vía query string (req.query). validator.webpay_end acepta exactamente una de tres combinaciones estrictas - (1) solo token_ws (flujo normal aprobado o rechazado), (2) TBK_TOKEN + TBK_ORDEN_COMPRA + TBK_ID_SESION (anulado por el usuario), o (3) los 4 campos juntos (timeout en Webpay). Si el pago es autorizado redirige (302) a /pago/ok/{order}; ante error renderiza vista HTML de mensaje.
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador del carrito asociado a la transacción
   *         schema:
   *           type: string
   *       - in: query
   *         name: token_ws
   *         required: false
   *         description: Token de transacción Webpay (enviado solo en flujo normal, o junto a TBK_* en timeout)
   *         schema:
   *           type: string
   *       - in: query
   *         name: TBK_TOKEN
   *         required: false
   *         description: Token enviado por Webpay en anulación o timeout
   *         schema:
   *           type: string
   *       - in: query
   *         name: TBK_ORDEN_COMPRA
   *         required: false
   *         description: Orden de compra enviada por Webpay en anulación o timeout
   *         schema:
   *           type: string
   *       - in: query
   *         name: TBK_ID_SESION
   *         required: false
   *         description: ID de sesión enviado por Webpay en anulación o timeout
   *         schema:
   *           type: string
   *     responses:
   *       302:
   *         description: Redirección a /pago/ok/{order} cuando el pago es autorizado
   *       400:
   *         description: Error de validación, pago anulado, timeout o transacción rechazada (vista HTML)
   *       500:
   *         description: Error interno al procesar el retorno de Webpay (vista HTML)
   *   post:
   *     tags:
   *       - WebPay
   *     summary: servicio de retorno de pago (POST)
   *     description: Comparte el mismo controlador webpay_end que GET. Nota - en la implementación actual (lib/06.webpay/controller.js línea 70), el controlador únicamente valida req.query (con las mismas 3 combinaciones estrictas de token_ws / TBK_*) y no lee req.body.
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador del carrito asociado a la transacción
   *         schema:
   *           type: string
   *       - in: query
   *         name: token_ws
   *         required: false
   *         description: Token de transacción Webpay (enviado solo en flujo normal, o junto a TBK_* en timeout)
   *         schema:
   *           type: string
   *       - in: query
   *         name: TBK_TOKEN
   *         required: false
   *         description: Token enviado por Webpay en anulación o timeout
   *         schema:
   *           type: string
   *       - in: query
   *         name: TBK_ORDEN_COMPRA
   *         required: false
   *         description: Orden de compra enviada por Webpay en anulación o timeout
   *         schema:
   *           type: string
   *       - in: query
   *         name: TBK_ID_SESION
   *         required: false
   *         description: ID de sesión enviado por Webpay en anulación o timeout
   *         schema:
   *           type: string
   *     requestBody:
   *       required: false
   *       description: Actualmente ignorado por controller.js (solo procesa req.query). Se documenta como opcional para compatibilidad con retornos POST de Webpay.
   *       content:
   *         application/x-www-form-urlencoded:
   *           schema:
   *             type: object
   *             properties:
   *               token_ws:
   *                 type: string
   *               TBK_TOKEN:
   *                 type: string
   *               TBK_ORDEN_COMPRA:
   *                 type: string
   *               TBK_ID_SESION:
   *                 type: string
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *       302:
   *         description: Redirección a /pago/ok/{order} cuando el pago es autorizado
   *       400:
   *         description: Error de validación, pago anulado, timeout o transacción rechazada (vista HTML)
   *       500:
   *         description: Error interno al procesar el retorno de Webpay (vista HTML)
   */
  //@route('/api/webpay/end/:id')
  //@method(['get','post'])
  webpay_end: controlador.webpay_end,

  /**
   * @swagger
   * /pago/ok/{order}:
   *   get:
   *     tags:
   *       - Views
   *     summary: Pagina de pago exitoso
   *     description: Pagina de pago exitoso
   *     parameters:
   *       - in: path
   *         name: order
   *         required: true
   *         description: Orden de compra del pedido
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   */
  //@route('/pago/ok/:order')
  //@method(['get'])
  pago_ok: controlador.pago_ok,
};
