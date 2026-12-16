const { Sequelize } = require('sequelize');
const config = require('./config/config.json').development;

// Veza sa MySQL bazom. Ista podešavanja koristi i sequelize-cli kada pravi tabele.
const sequelize = new Sequelize(config.database, config.username, config.password, {
  host: config.host,
  dialect: config.dialect,
  logging: false
});

module.exports = sequelize;
