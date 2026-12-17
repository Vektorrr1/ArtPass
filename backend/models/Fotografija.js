const { Model, DataTypes } = require('sequelize');
const sequelize = require('../db');

class Fotografija extends Model {}

Fotografija.init(
  {
    naslov: { type: DataTypes.STRING, allowNull: false },
    // adresa slike: link sa interneta ili putanja do slike koja stiže uz aplikaciju
    adresa: { type: DataTypes.STRING(500), allowNull: false },
    izlozbaId: { type: DataTypes.INTEGER, allowNull: false }
  },
  { sequelize, modelName: 'Fotografija', tableName: 'fotografije' }
);

module.exports = Fotografija;
