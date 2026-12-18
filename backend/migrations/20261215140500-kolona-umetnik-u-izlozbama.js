// Dodavanje kolone: izložba dobija ime umetnika.
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('izlozbe', 'umetnik', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('izlozbe', 'umetnik');
  }
};
