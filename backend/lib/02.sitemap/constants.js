import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.sitemap = 'Error al generar sitemap.xml';
_constants.error.rest.sitemap_no_directory = 'No se encontró el directorio del host';

export default _constants;