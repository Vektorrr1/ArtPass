const { Model, DataTypes } = require('sequelize');
const sequelize = require('../db');

class Korisnik extends Model {}

Korisnik.init(
  {
    ime: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    // u bazi se čuva heš lozinke
    lozinka: { type: DataTypes.STRING, allowNull: false },
    // posetilac, kontrolor ili admin
    uloga: { type: DataTypes.STRING, allowNull: false, defaultValue: 'posetilac' }
  },
  { sequelize, modelName: 'Korisnik', tableName: 'korisnici' }
);

module.exports = Korisnik;
