// podešavanja iz fajla .env (nalog za slanje mejlova) učitavaju se pre svega ostalog
require('dotenv').config({ quiet: true });

const express = require('express');
const cors = require('cors');
const sequelize = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/izlozbe', require('./routes/izlozbe'));
app.use('/api/galerije', require('./routes/galerije'));
app.use('/api/prijave', require('./routes/prijave'));

// zahtev ka adresi koja ne postoji
app.use((req, res) => {
  res.status(404).json({ poruka: 'Tražena adresa ne postoji' });
});

// sve greške iz kontrolera stižu ovde, pa i one dobijaju odgovor u JSON formatu
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ poruka: 'Podaci nisu poslati u ispravnom JSON formatu' });
  }

  console.error(err);
  res.status(500).json({ poruka: 'Došlo je do greške na serveru' });
});

async function start() {
  try {
    await sequelize.authenticate();
  } catch (err) {
    console.error('Baza nije dostupna: ' + err.message);
    return;
  }

  app.listen(PORT, () => {
    console.log('ArtPass server radi na adresi http://localhost:' + PORT);
  });
}

start();
