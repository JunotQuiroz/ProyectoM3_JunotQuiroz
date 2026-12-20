
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import stocksHandler from "./api/stocks.js";
import chatHandler from "./api/functions.js";

const PORT = 3000;
const HOST = "127.0.0.1";

const allowedHosts = new Set([
    `${HOST}:${PORT}`,
    `localhost:${PORT}`
]);

const pages = new Set([
    "/",
    "/home",
    "/chat",
    "/about"
]);

const imageTypes = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon"
};

const publicScripts = new Set([
    "/src/app.js",
    "/src/chat.js",
    "/src/dashboard.js",
    "/src/history.js",
    "/src/mentors.js",
    "/src/profile.js",
    "/src/stock-panel.js",
    "/src/stock-service.js",
    "/src/utils.js"
]);

function adaptApiResponse(res) {

    res.status = function (statusCode) {

        res.statusCode = statusCode;

        return res;

    };

    res.json = function (data) {

        res.setHeader("Content-Type", "application/json; charset=utf-8");

        return res.end(JSON.stringify(data));

    };

}

async function readJsonBody(req) {

    const chunks = [];

    const MAX_BODY_BYTES = 1024 * 1024;

    let totalBytes = 0;

    for await (const chunk of req) {

        totalBytes += chunk.length;

        if (totalBytes <= MAX_BODY_BYTES) {

            chunks.push(chunk);

        }

    }

    if (totalBytes > MAX_BODY_BYTES) {

        const error = new Error("Solicitud demasiado grande");

        error.statusCode = 413;

        throw error;

    }

    const body = Buffer.concat(chunks).toString("utf8");

    return JSON.parse(body);

}

const server = createServer(async (req, res) => {

    const url = new URL(req.url, `http://${HOST}:${PORT}`);

const pathname = url.pathname;

req.query = Object.fromEntries(url.searchParams);

console.log("Ruta solicitada:", pathname);


res.setHeader("Content-Type", "text/plain; charset=utf-8");

if (!allowedHosts.has(req.headers.host)) {

    res.statusCode = 403;

    return res.end("Acceso no permitido");

}

if (pathname.startsWith("/api/")) {

    const origin = req.headers.origin;

    const fetchSite = req.headers["sec-fetch-site"];

    const expectedOrigin = `http://${req.headers.host}`;

    if (
        (origin && origin !== expectedOrigin) ||
        (fetchSite && !["same-origin", "none"].includes(fetchSite))
    ) {

        adaptApiResponse(res);

        return res.status(403).json({
            error: "Origen no permitido"
        });

    }

}

if (pathname === "/api/stocks") {

    adaptApiResponse(res);

    try {

        return await stocksHandler(req, res);

    } catch (error) {

        console.error("Error interno en la API bursátil");

        if (!res.headersSent) {

            return res.status(500).json({
                error: "Error interno del servidor"
            });

        }

        if (!res.writableEnded) {
            res.destroy();
        }

        return;

    }

}

if (pathname === "/api/functions") {

    adaptApiResponse(res);

    if (req.method !== "POST") {

        res.setHeader("Allow", "POST");

        return res.status(405).json({
            error: "Método no permitido"
        });

    }

    const contentType = req.headers["content-type"]
        ?.split(";")[0].trim().toLowerCase();

    if (contentType !== "application/json") {

        return res.status(415).json({
            error: "Formato no permitido"
        });

    }

    try {

        req.body = await readJsonBody(req);

if (
    !req.body ||
    typeof req.body !== "object" ||
    Array.isArray(req.body)
) {

    return res.status(400).json({
        error: "El cuerpo debe ser un objeto JSON"
    });

}

return await chatHandler(req, res);

    } catch (error) {

        if (res.headersSent) {

    if (!res.writableEnded) {
        res.destroy();
    }

    return;

}

        if (error.statusCode === 413) {

            return res.status(413).json({
                error: "Solicitud demasiado grande"
            });

        }

        if (error instanceof SyntaxError) {

            return res.status(400).json({
                error: "JSON inválido"
            });

        }

        return res.status(500).json({
            error: "Error interno del servidor"
        });

    }

}

if (pages.has(pathname)) {

    try {

        const html = await readFile(
            new URL("./src/index.html", import.meta.url),
            "utf-8"
        );

        res.statusCode = 200;

        res.setHeader("Content-Type", "text/html; charset=utf-8");

        return res.end(html);

    } catch (error) {

        console.error("Error al leer index.html:", error.message);

        res.statusCode = 500;

        return res.end("Error interno del servidor");

    }

}


if (pathname === "/src/styles.css") {

    try {

        const css = await readFile(
            new URL("./src/styles.css", import.meta.url),
            "utf-8"
        );

        res.statusCode = 200;

        res.setHeader("Content-Type", "text/css; charset=utf-8");

        return res.end(css);

    } catch (error) {

        console.error("Error al leer styles.css:", error.message);

        res.statusCode = 500;

        return res.end("Error al cargar los estilos");

    }

}


if (publicScripts.has(pathname)) {

    try {

        const javascript = await readFile(
            new URL("." + pathname, import.meta.url),
            "utf-8"
        );

        res.statusCode = 200;

        res.setHeader(
            "Content-Type",
            "text/javascript; charset=utf-8"
        );

        return res.end(javascript);

    } catch (error) {

        console.error("Error al leer JavaScript:", error.message);

        res.statusCode = 500;

        return res.end("Error al cargar JavaScript");

    }

}


const extension = extname(pathname).toLowerCase();

const imageType = imageTypes[extension];

const isPublicImage =
    /^\/assets\/images\/(?:[\w-]+\/)*[\w-]+\.\w+$/.test(pathname);

if (isPublicImage && imageType) {

    try {

        const image = await readFile(
            new URL("." + pathname, import.meta.url)
        );

        res.statusCode = 200;

        res.setHeader("Content-Type", imageType);

        return res.end(image);

    } catch (error) {

        console.error("Error al cargar imagen:", error.message);

        res.statusCode = 404;

        return res.end("Imagen no encontrada");

    }

}

res.statusCode = 404;

return res.end("Ruta no encontrada");


});

server.listen(PORT, HOST, () => {

    console.log("Mentor Club Lab iniciado.");

    console.log(`http://${HOST}:${PORT}`);

});
