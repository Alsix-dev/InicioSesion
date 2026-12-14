// - Encontrar .env independientemente del directorio desde el que iniciemos Node.
// - Comprobar que las credenciales necesarias estén configuradas.
// - Crear el pool de conexiones únicamente después de cargar las variables.
import dotenv from "dotenv";
import mysql from "mysql2/promise";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Obtener la ubicación de este archivo
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar el archivo .env de backend
const resultado = dotenv.config({
    path: path.resolve(__dirname, "../.env")
});

if (resultado.error) {
    throw new Error("No se pudo cargar el archivo .env");
}

// Comprobar variables necesarias
const variablesRequeridas = [
    "DB_HOST",
    "DB_USER",
    "DB_PASSWORD",
    "DB_NAME"
];

for (const variable of variablesRequeridas) {
    if (!process.env[variable]) {
        throw new Error(`Falta configurar ${variable} en .env`);
    }
}

// Crear pool de conexiones
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// try {
//     const conexion = await pool.getConnection();

//     console.log("Conexión con MySQL exitosa");

//     conexion.release();

// } catch (error) {
//     console.error("Error al conectar con MySQL:", error);
// }

export default pool;
