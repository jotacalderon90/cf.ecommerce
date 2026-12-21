import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.favicon = 'Error al obtener favicon';
_constants.error.rest.robots = 'Error al obtener robots';

export default _constants;