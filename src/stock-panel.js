
import { getStockData, formatStockSessionDate } from './stock-service.js';

// ========================================
// Configuración del panel bursátil
// ========================================

const CACHE_TTL = 15 * 60 * 1000;

let lastLoadedAt = null;
let pending = false;

// Formatos numéricos

const currency = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "USD",
    currencyDisplay: "narrowSymbol"
});

const signedCurrency = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "USD",
    currencyDisplay: "narrowSymbol",
    signDisplay: "exceptZero"
});

const signedNumber = new Intl.NumberFormat("es-MX", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: "exceptZero"
});

// Formatear valores numéricos

function formatValue(value, formatter) {
    return Number.isFinite(value)
        ? formatter.format(value)
        : "—";
}

// Actualizar elementos del DOM

function setText(id, value) {
    document.getElementById(id).textContent = value;
}

// Limpiar información bursátil

function clearPanel() {

    setText("stock-price", "— USD");
    setText("stock-change", "Sin datos disponibles");

    document.getElementById("stock-change")
        .classList.remove("is-positive", "is-negative");

    ["open", "high", "low", "volume"].forEach(field => {
        setText("stock-" + field, "—");
    });

    setText("stock-date", "");
}

// Renderizar información bursátil

function renderStock(data) {

    setText(
        "stock-price",
        currency.format(data.close) + " USD"
    );

    const change = document.getElementById("stock-change");

    const amount = formatValue(
        data.change,
        signedCurrency
    );

    const percent = Number.isFinite(data.changePercent)
        ? " (" + signedNumber.format(data.changePercent) + "%)"
        : "";

    change.textContent = amount + percent;

    change.classList.toggle(
        "is-positive",
        Number.isFinite(data.change) && data.change > 0
    );

    change.classList.toggle(
        "is-negative",
        Number.isFinite(data.change) && data.change < 0
    );

    ["open", "high", "low"].forEach(field => {
        setText(
            "stock-" + field,
            formatValue(data[field], currency)
        );
    });

    setText(
        "stock-volume",
        formatValue(
            data.volume,
            new Intl.NumberFormat("es-MX", {
                maximumFractionDigits: 0
            })
        )
    );

   const sessionDate = formatStockSessionDate(data.timestamp);

setText(

    "stock-date",

    sessionDate !== null

        ? `Fecha de sesión: ${sessionDate}`

        : "Fecha de sesión no disponible"

);

}

// ========================================
// Cargar información bursátil
// ========================================

export async function loadStockPanel() {

    const panel = document.getElementById("stock-panel");

    if (!panel || panel.hidden || pending) {
        return;
    }

    if (
        lastLoadedAt !== null &&
        Date.now() - lastLoadedAt < CACHE_TTL
    ) {
        return;
    }

    const retry = document.getElementById("stock-retry");

    retry.onclick = () => {
        void loadStockPanel();
    };

    retry.hidden = true;
    pending = true;

    clearPanel();

    setText(
        "stock-status",
        "Consultando información bursátil…"
    );

    try {

        const data = await getStockData("TSLA");

        renderStock(data);

        setText(
            "stock-status",
            "Datos de la sesión anterior"
        );

        lastLoadedAt = Date.now();

    } catch {

        clearPanel();

        setText(
            "stock-status",
            "No fue posible consultar el servicio bursátil."
        );

        retry.hidden = false;

    } finally {

        pending = false;

    }

}
