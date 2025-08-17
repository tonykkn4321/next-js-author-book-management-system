// models/authors.js
const { DataTypes } = require('sequelize');
const sequelize = require('../lib/db');

const Author = sequelize.define('Author', {
  first_name: { type: DataTypes.STRING, allowNull: false },
  last_name: { type: DataTypes.STRING, allowNull: false },
});

module.exports = Author;
