import http from "node:http";
import pool from "./config/database.js";
// import dotenv from "dotenv";

// dotenv.config({
//     path: "./backend/.env"
// });

const PORT = process.env.PORT || 3000;

const servidor = http.createServer(async (req, res) => {

    if (req.method === "GET" && req.url === "/api/health") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            mensaje: "Servidor funcionando correctamente"
        }));

        return;
    }

    if (req.method === "GET" && req.url === "/api/health/db") {

        try {
            await pool.query("SELECT 1");

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                mensaje: "Conexión con MySQL exitosa"
            }));

        } catch (error) {

            console.error("Error MySQL:", error);

            res.writeHead(503, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                mensaje: "No se pudo conectar con MySQL"
            }));
        }

        return;
    }

    res.writeHead(404, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        mensaje: "Ruta no encontrada"
    }));

});

servidor.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});


// import http from "node:http";

// const servidor = http.createServer((req, res) => {
//     if (req.method === "POST" && req.url === "/api/registro") {
//         res.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         res.end(JSON.stringify({
//             mensaje: "Registro recibido"
//         }));
//     }
// });

// servidor.listen(3000, () => {
//     console.log("Servidor iniciado en el puerto 3000");
// });