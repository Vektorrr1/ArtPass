const Korisnik = require('./Korisnik');
const Galerija = require('./Galerija');
const Izlozba = require('./Izlozba');
const Fotografija = require('./Fotografija');
const Prijava = require('./Prijava');

// u jednoj galeriji se održava više izložbi
Galerija.hasMany(Izlozba, { as: 'izlozbe', foreignKey: 'galerijaId' });
Izlozba.belongsTo(Galerija, { as: 'galerija', foreignKey: 'galerijaId' });

// izložba ima više fotografija
Izlozba.hasMany(Fotografija, { as: 'fotografije', foreignKey: 'izlozbaId' });
Fotografija.belongsTo(Izlozba, { as: 'izlozba', foreignKey: 'izlozbaId' });

// prijava povezuje posetioca sa izložbom na koju dolazi
Korisnik.hasMany(Prijava, { as: 'prijave', foreignKey: 'korisnikId' });
Prijava.belongsTo(Korisnik, { as: 'posetilac', foreignKey: 'korisnikId' });
Izlozba.hasMany(Prijava, { as: 'prijave', foreignKey: 'izlozbaId' });
Prijava.belongsTo(Izlozba, { as: 'izlozba', foreignKey: 'izlozbaId' });

module.exports = { Korisnik, Galerija, Izlozba, Fotografija, Prijava };
