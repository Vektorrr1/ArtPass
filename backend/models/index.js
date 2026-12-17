const Korisnik = require('./Korisnik');
const Galerija = require('./Galerija');
const Izlozba = require('./Izlozba');
const Fotografija = require('./Fotografija');

// u jednoj galeriji se održava više izložbi
Galerija.hasMany(Izlozba, { as: 'izlozbe', foreignKey: 'galerijaId' });
Izlozba.belongsTo(Galerija, { as: 'galerija', foreignKey: 'galerijaId' });

// izložba ima više fotografija
Izlozba.hasMany(Fotografija, { as: 'fotografije', foreignKey: 'izlozbaId' });
Fotografija.belongsTo(Izlozba, { as: 'izlozba', foreignKey: 'izlozbaId' });

module.exports = { Korisnik, Galerija, Izlozba, Fotografija };
