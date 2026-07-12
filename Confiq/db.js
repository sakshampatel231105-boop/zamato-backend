const Sequelize = require('sequelize');

const db = new Sequelize('zamato', 'root', 'root@123', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

 

module.exports = db;