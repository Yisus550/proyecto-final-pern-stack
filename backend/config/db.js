import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import colors from "colors";

dotenv.config();

const sequelize = new Sequelize(process.env.DB_URL);

export function getSequelizeInstance() {
  return sequelize;
}

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log(colors.green("Database connected successfully"));
  } catch (error) {
    console.error(colors.red("Unable to connect to the database:", error));
  }
};

export default connectDB;
