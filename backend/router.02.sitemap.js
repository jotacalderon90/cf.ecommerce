import controlador from './lib/02.sitemap/controller.js';

export default {
  /**
   * @swagger
   * /sitemap.xml:
   *   get:
   *     tags:
   *       - Sitemap
   *     summary: Obtener mapa del sitio en formato XML
   *     description: Obtener mapa del sitio en formato XML
   *     responses:
   *       200:
   *         description: Sitemap XML generado exitosamente
   *         content:
   *           text/xml:
   *             schema:
   *               type: string
   */
  //@route('/sitemap.xml')
  //@method(['get'])
  sitemap: controlador.sitemap,
};
