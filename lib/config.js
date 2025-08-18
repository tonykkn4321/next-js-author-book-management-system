// lib/config.js

const env = process.env.NODE_ENV || 'development';

const config = {
  development: {
    username: 'root',
    password: 'Aa161616',
    database: 'author_book_management_system',
    host: 'localhost',
    dialect: 'mysql',
    logging: true,
  },
  test: {
    username: 'test_user',
    password: 'test_pass',
    database: 'test_db',
    host: 'localhost',
    dialect: 'postgres',
    logging: false,
  },
  production: {
    use_env_variable: 'DATABASE_URL',
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false, // Railway uses self-signed certs
      },
    },
    logging: false,
  },
};

module.exports = config[env];
