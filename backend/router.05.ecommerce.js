import controlador from './lib/05.ecommerce/controller.js';

export default {
  /**
   * @swagger
   * /ecommerce/carro-de-solicitud:
   *   get:
   *     tags:
   *       - Ecommerce
   *     summary: Obtener carro de cotización
   *     description: Obtener carro de cotización
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   */
  //@route('/ecommerce/carro-de-solicitud')
  //@method(['get'])
  view: controlador.view,

  /**
   * @swagger
   * /api/ecommerce:
   *   post:
   *     tags:
   *       - Ecommerce
   *     summary: Generar cotización
   *     description: Generar cotización
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - email
   *               - product
   *             properties:
   *               email:
   *                 type: string
   *               subject:
   *                 type: string
   *               message:
   *                 type: string
   *               template:
   *                 type: string
   *               g-recaptcha-response:
   *                 type: string
   *                 description: Requerido en producción cuando RECAPTCHA_PRIVATE está configurado
   *               product:
   *                 type: array
   *                 minItems: 1
   *                 items:
   *                   type: object
   *                   required:
   *                     - id
   *                     - cant
   *                   properties:
   *                     id:
   *                       type: string
   *                     cant:
   *                       type: integer
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/ecommerce')
  //@method(['post'])
  api: controlador.api,
};
