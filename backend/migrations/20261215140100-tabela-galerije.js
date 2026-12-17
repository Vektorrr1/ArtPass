module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('galerije', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      naziv: { type: Sequelize.STRING, allowNull: false },
      adresa: { type: Sequelize.STRING, allowNull: false },
      grad: { type: Sequelize.STRING, allowNull: false },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('galerije');
  }
};
