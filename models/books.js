// models/books.js
const { DataTypes } = require('sequelize');
const sequelize = require('../lib/db');
const Author = require('./authors');

const Book = sequelize.define('Book', {
  title: { type: DataTypes.STRING, allowNull: false },
  year: { type: DataTypes.INTEGER, allowNull: false },
  author_id: { type: DataTypes.INTEGER, allowNull: false },
});

Author.hasMany(Book, { foreignKey: 'author_id', onDelete: 'CASCADE' });
Book.belongsTo(Author, { foreignKey: 'author_id', onDelete: 'CASCADE' });

module.exports = Book;
