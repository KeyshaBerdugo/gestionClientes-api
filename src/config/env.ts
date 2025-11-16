import dotenv from "dotenv";
dotenv.config();

export const env = {
  db: {
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    name: process.env.DB_NAME!,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 10),
  }
};
