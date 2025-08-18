// lib/db.js
const { Sequelize } = require('sequelize');
const dbConfig = require('./config');

let sequelize;

if (dbConfig.use_env_variable) {
  sequelize = new Sequelize(process.env[dbConfig.use_env_variable], {
    dialect: dbConfig.dialect,
    dialectOptions: dbConfig.dialectOptions,
    logging: dbConfig.logging,
  });
} else {
  sequelize = new Sequelize(
    dbConfig.database,
    dbConfig.username,
    dbConfig.password,
    {
      host: dbConfig.host,
      dialect: dbConfig.dialect,
      logging: dbConfig.logging,
    }
  );
}

// Test connection and sync models
(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Connected to PostgreSQL');

    await sequelize.sync({ alter: true }); // Auto-create/update tables
    console.log('✅ Tables synced');
  } catch (err) {
    console.error('❌ PostgreSQL connection error:', err);
  }
})();

module.exports = sequelize;
