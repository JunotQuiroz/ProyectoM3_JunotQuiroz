
// ========================================
// Mentor Club - API de información bursátil
// Proveedor: Massive API
// ========================================

const ALLOWED_TICKERS = ["TSLA"];

// Configuración de caché bursátil

const CACHE_TTL = 15 * 60 * 1000;

const stockCache = new Map();

// Limpiar caché para pruebas automatizadas

export function clearStockCache() {
    stockCache.clear();
}

export default async function handler(req, res) {

    // 1. Validar método HTTP

    if (req.method !== "GET") {

        res.setHeader("Allow", "GET");

        return res.status(405).json({
            error: "Método no permitido."
        });

    }

    // 2. Validar símbolo bursátil

    const ticker = String(req.query?.ticker ?? "")
        .trim()
        .toUpperCase();

    if (!ALLOWED_TICKERS.includes(ticker)) {

        return res.status(400).json({
            error: "Símbolo bursátil no permitido."
        });

    }

    // 3. Obtener API Key privada

    const apiKey = process.env.MASSIVE_API_KEY;

    if (!apiKey) {

        return res.status(500).json({
            error: "Servicio bursátil no configurado."
        });

    }

    // 3.1. Consultar caché bursátil

const cachedStock = stockCache.get(ticker);

if (cachedStock) {

    if (Date.now() < cachedStock.expiresAt) {

        return res.status(200).json(cachedStock.data);

    }

    stockCache.delete(ticker);

}
    // 4. Construir URL

    const url =
        `https://api.massive.com/v2/aggs/ticker/${ticker}/prev?adjusted=true`;

    // 5. Consultar Massive API

    try {

        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${apiKey}`
            },
            signal: AbortSignal.timeout(10000)
        });

        // 6. Validar respuesta HTTP

        if (response.status === 429) {

            return res.status(429).json({
                error: "Límite de consultas alcanzado."
            });

        }

        if (!response.ok) {

            return res.status(502).json({
                error: "No fue posible consultar Massive API."
            });

        }

        const data = await response.json();

        const stock = data.results?.[0];

        // 7. Validar disponibilidad de datos

        if (!stock) {

            return res.status(404).json({
                error: "No hay información bursátil disponible."
            });

        }

        // 8. Calcular variación de la sesión

        const change = stock.c - stock.o;

        const changePercent = stock.o > 0
            ? (change / stock.o) * 100
            : null;

        // 9. Normalizar información bursátil

const stockData = {
    ticker: ticker,
    company: "Tesla",
    currency: "USD",
    open: stock.o,
    close: stock.c,
    high: stock.h,
    low: stock.l,
    volume: stock.v,
    change: Number(change.toFixed(2)),
    changePercent: changePercent === null
        ? null
        : Number(changePercent.toFixed(2)),
    timestamp: stock.t,
    source: "Massive",
    dataType: "previous-session"
};

// 10. Guardar información en caché

stockCache.set(ticker, {
    data: stockData,
    expiresAt: Date.now() + CACHE_TTL
});

// 11. Entregar respuesta al frontend

return res.status(200).json(stockData);

    } catch (error) {

        console.error("Error en API bursátil:", error.name);

        return res.status(502).json({
            error: "Error de comunicación con el servicio bursátil."
        });

    }

}
