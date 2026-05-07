import { Sequelize } from "sequelize";
import config from "./config.js";

const sequelize = new Sequelize(
  config.mysql.database,
  config.mysql.username,
  config.mysql.password,
  {
    host: config.mysql.host,
    dialect: config.mysql.dialect,
    logging: false
  }
);

export default sequelize;