module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('fotografije', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      naslov: { type: Sequelize.STRING, allowNull: false },
      adresa: { type: Sequelize.STRING(500), allowNull: false },
      // kada se obriše izložba, baza briše i njene fotografije
      izlozbaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'izlozbe', key: 'id' },
        onDelete: 'CASCADE'
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('fotografije');
  }
};
