import dotenv from 'dotenv';
import { Sequelize } from 'sequelize';

dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_NAME || 'gestor_prioridade',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASS || 'postgres',
  {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 5432),
    dialect: 'postgres',
    logging: false,
  }
);

export async function connectDB() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('✅ Database connected & synced');
  } catch (err) {
    console.error('❌ Database connection error:', err);
    throw err;
  }
}
