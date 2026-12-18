const { Model, DataTypes } = require('sequelize');
const sequelize = require('../db');

class Izlozba extends Model {}

Izlozba.init(
  {
    naziv: { type: DataTypes.STRING, allowNull: false },
    umetnik: { type: DataTypes.STRING, allowNull: false, defaultValue: '' },
    opis: { type: DataTypes.STRING, allowNull: false },
    // prvi i poslednji dan izložbe, u obliku GGGG-MM-DD
    datumOd: { type: DataTypes.DATEONLY, allowNull: false },
    datumDo: { type: DataTypes.DATEONLY, allowNull: false },
    galerijaId: { type: DataTypes.INTEGER, allowNull: false }
  },
  { sequelize, modelName: 'Izlozba', tableName: 'izlozbe' }
);

module.exports = Izlozba;
