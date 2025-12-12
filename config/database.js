require('dotenv').config();
const { Sequelize } = require("sequelize");

// Crear la conexión con Sequelize usando variables del .env
const sequelize = new Sequelize(
  process.env.DB_NAME,      // Nombre de la base de datos
  process.env.DB_USER,      // Usuario
  process.env.DB_PASSWORD,  // Contraseña
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: false, // desactiva logs SQL (opcional)
  }
);

// Probar la conexión
async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a MySQL establecida correctamente.');
  } catch (error) {
    console.error('❌ Error al conectar a MySQL:', error);
  }
}

connectDB();

module.exports = sequelize;