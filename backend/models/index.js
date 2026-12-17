const Korisnik = require('./Korisnik');
const Galerija = require('./Galerija');
const Izlozba = require('./Izlozba');

// u jednoj galeriji se održava više izložbi
Galerija.hasMany(Izlozba, { as: 'izlozbe', foreignKey: 'galerijaId' });
Izlozba.belongsTo(Galerija, { as: 'galerija', foreignKey: 'galerijaId' });

module.exports = { Korisnik, Galerija, Izlozba };
