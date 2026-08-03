require("dotenv").config({ quiet: true });
const { Sequelize } = require("sequelize");

// One shared connection, used by the model and the seed script.
const db = new Sequelize(process.env.DATABASE_URL, {
  logging: false,
});

module.exports = db;
