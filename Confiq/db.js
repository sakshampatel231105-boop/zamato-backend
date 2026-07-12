const Sequelize = require('sequelize');

const db = new Sequelize('defaultdb', 'avnadmin', 'AVNS_Bf8D_yJa5by35imGxxh', {
    host: 'mysql-672c789-my-project-zomato.a.aivencloud.com',
    port: 20089,
    dialect: 'mysql',
    logging: false,
    dialectOptions: {
        ssl: {
            rejectUnauthorized: false
        }
    }
});

module.exports = db;