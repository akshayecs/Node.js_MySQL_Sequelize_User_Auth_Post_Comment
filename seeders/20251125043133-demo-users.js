"use strict";

const bcrypt = require("bcryptjs");

module.exports = {
  async up (queryInterface, Sequelize) {
    const hashedPassword1 = await bcrypt.hash("password123", 10);

    return queryInterface.bulkInsert("users", [
      {
        name: "Akshay Prajapati",
        email: "akshay@example.com",
        password: hashedPassword1,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete("users", null, {});
  }
};
