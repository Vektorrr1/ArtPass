module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('korisnici', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      ime: { type: Sequelize.STRING, allowNull: false },
      email: { type: Sequelize.STRING, allowNull: false, unique: true },
      lozinka: { type: Sequelize.STRING, allowNull: false },
      uloga: { type: Sequelize.STRING, allowNull: false, defaultValue: 'posetilac' },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('korisnici');
  }
};
