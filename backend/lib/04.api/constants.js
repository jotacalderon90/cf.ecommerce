import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.total = 'Error al obtener total';
_constants.error.rest.collection = 'Error al obtener colección';

export default _constants;
