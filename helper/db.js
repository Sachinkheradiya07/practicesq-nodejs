import Sequelize from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const db = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
    }
);

const connectDB = async () => {
    try {
        await db.authenticate();
        console.log('Database connected successfully.');
        await db.sync();
        console.log('All tables synced.');

    } catch (error) {
        console.error('Database connection failed:', error);
    }
};

connectDB();

export default db;
