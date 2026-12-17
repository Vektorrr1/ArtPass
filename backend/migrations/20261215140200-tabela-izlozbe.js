module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('izlozbe', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      naziv: { type: Sequelize.STRING, allowNull: false },
      opis: { type: Sequelize.STRING, allowNull: false },
      datumOd: { type: Sequelize.DATEONLY, allowNull: false },
      datumDo: { type: Sequelize.DATEONLY, allowNull: false },
      galerijaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'galerije', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('izlozbe');
  }
};
