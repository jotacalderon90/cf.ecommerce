import mongo from './mongo/index.js';

const motores = { mongo };
const motor = process.env.DB_MOTOR;

if (!motores[motor]) {
  console.error('Motor de BD inválido');
  process.exit(1);
}

export default motores[motor];
