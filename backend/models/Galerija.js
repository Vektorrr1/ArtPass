const { Model, DataTypes } = require('sequelize');
const sequelize = require('../db');

// Galerija je mesto na kome se izložba održava.
class Galerija extends Model {}

Galerija.init(
  {
    naziv: { type: DataTypes.STRING, allowNull: false },
    adresa: { type: DataTypes.STRING, allowNull: false },
    grad: { type: DataTypes.STRING, allowNull: false }
  },
  { sequelize, modelName: 'Galerija', tableName: 'galerije' }
);

module.exports = Galerija;
