import controlador from './lib/07.flow/controller.js';

export default {
  /**
   * @swagger
   * /api/flow/start/{order}:
   *   get:
   *     tags:
   *       - Flow
   *     summary: servicio para cargar flujo de flow
   *     description: servicio para cargar flujo de flow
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
  //@route('/api/flow/start/:order')
  //@method(['get'])
  flow_start: controlador.flow_start,

  /**
   * @swagger
   * /api/flow/end/{order}/{sessionId}:
   *   post:
   *     tags:
   *       - Flow
   *     summary: servicio de retorno de pago flow
   *     description: servicio de retorno de pago flow
   *     parameters:
   *       - in: path
   *         name: order
   *         required: true
   *         description: Orden de compra (string numérico de 14 dígitos YYYYMMDDHHMMSS)
   *         schema:
   *           type: string
   *       - in: path
   *         name: sessionId
   *         required: true
   *         description: Identificador de sesión del pago
   *         schema:
   *           type: string
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - token
   *             properties:
   *               token:
   *                 type: string
   *                 description: Token de confirmación enviado por Flow
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/flow/end/:order/:sessionId')
  //@method(['post'])
  flow_end: controlador.flow_end,
};
