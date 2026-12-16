
// ==========================================
// Mentor Club - Pruebas del backend bursátil
// ==========================================

import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach
} from "vitest";

import handler from "../api/stocks.js";


// 1. Simulación de la respuesta HTTP

function createResponse() {

    const res = {
        setHeader: vi.fn(),
        status: vi.fn(),
        json: vi.fn()
    };

    res.status.mockReturnValue(res);
    res.json.mockReturnValue(res);

    return res;
}


// 2. Datos simulados de Massive API

const massiveResponse = {
    ticker: "TSLA",
    status: "OK",
    resultsCount: 1,
    results: [
        {
            T: "TSLA",
            o: 357.10,
            c: 362.57,
            h: 370.58,
            l: 349.0303,
            v: 44133588,
            t: 1797213600000
        }
    ]
};


// 3. Configuración de las pruebas

beforeEach(() => {

    vi.stubEnv(
        "MASSIVE_API_KEY",
        "test-api-key"
    );

    vi.stubGlobal("fetch", vi.fn());

    fetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => massiveResponse
    });

});


// 4. Restaurar el entorno

afterEach(() => {

    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();

});


// 5. Pruebas automatizadas

describe("API bursátil de Mentor Club", () => {


    // PRUEBA 1: Consulta exitosa

    it("Devuelve información de Tesla", async () => {

        const req = {
            method: "GET",
            query: {
                ticker: "TSLA"
            }
        };

        const res = createResponse();

        await handler(req, res);

        expect(res.status)
            .toHaveBeenCalledWith(200);

        expect(res.json)
            .toHaveBeenCalledWith(
                expect.objectContaining({
                    ticker: "TSLA",
                    company: "Tesla",
                    currency: "USD",
                    source: "Massive"
                })
            );

        expect(fetch)
            .toHaveBeenCalledTimes(1);

    });


    // PRUEBA 2: Normalización de datos

    it("Normaliza precios y calcula variaciones", async () => {

        const req = {
            method: "GET",
            query: {
                ticker: "TSLA"
            }
        };

        const res = createResponse();

        await handler(req, res);

        expect(res.status)
            .toHaveBeenCalledWith(200);

        expect(res.json)
            .toHaveBeenCalledWith(
                expect.objectContaining({
                    open: 357.10,
                    close: 362.57,
                    high: 370.58,
                    low: 349.0303,
                    volume: 44133588,
                    change: 5.47,
                    changePercent: 1.53,
                    dataType: "previous-session"
                })
            );

    });


    // PRUEBA 3: Símbolo no autorizado

    it("Rechaza símbolos no autorizados", async () => {

        const req = {
            method: "GET",
            query: {
                ticker: "INVALID"
            }
        };

        const res = createResponse();

        await handler(req, res);

        const statusCode =
            res.status.mock.calls[0][0];

        expect(statusCode)
            .toBeGreaterThanOrEqual(400);

        expect(statusCode)
            .toBeLessThan(500);

        expect(fetch)
            .not.toHaveBeenCalled();

    });


    // PRUEBA 4: Método incorrecto

    it("Rechaza peticiones POST", async () => {

        const req = {
            method: "POST",
            query: {
                ticker: "TSLA"
            }
        };

        const res = createResponse();

        await handler(req, res);

        expect(res.status)
            .toHaveBeenCalledWith(405);

        expect(fetch)
            .not.toHaveBeenCalled();

    });


    // PRUEBA 5: Error de conexión

    it("Controla errores de conexión con Massive", async () => {

        fetch.mockRejectedValue(
            new Error("Error de conexión")
        );

        const req = {
            method: "GET",
            query: {
                ticker: "TSLA"
            }
        };

        const res = createResponse();

        await handler(req, res);

        expect(res.status)
            .toHaveBeenCalledWith(502);

        expect(res.json)
            .toHaveBeenCalled();

    });

});
