module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('prijave', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      kod: { type: Sequelize.STRING, allowNull: false, unique: true },
      status: { type: Sequelize.STRING, allowNull: false, defaultValue: 'vazeca' },
      korisnikId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'korisnici', key: 'id' }
      },
      izlozbaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'izlozbe', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('prijave');
  }
};
