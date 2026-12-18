const { Model, DataTypes } = require('sequelize');
const sequelize = require('../db');

// Prijava posetioca za dolazak na izložbu. Jedna prijava je jedna karta.
class Prijava extends Model {}

Prijava.init(
  {
    // kod karte, npr. AP-7F3A9C1B; isti kod je upisan u QR kod
    kod: { type: DataTypes.STRING, allowNull: false, unique: true },
    // vazeca ili iskoriscena
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'vazeca' },
    korisnikId: { type: DataTypes.INTEGER, allowNull: false },
    izlozbaId: { type: DataTypes.INTEGER, allowNull: false }
  },
  { sequelize, modelName: 'Prijava', tableName: 'prijave' }
);

module.exports = Prijava;
