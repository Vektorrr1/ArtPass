// Izmena kolone: opis izložbe može da bude duži od 255 znakova.
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('izlozbe', 'opis', {
      type: Sequelize.TEXT,
      allowNull: false
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('izlozbe', 'opis', {
      type: Sequelize.STRING,
      allowNull: false
    });
  }
};
