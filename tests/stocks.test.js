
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

import handler, {
    clearStockCache
} from "../api/stocks.js";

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
     clearStockCache();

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

    // PRUEBA 6: Reutilización de caché

it("Reutiliza los datos de la caché vigente", async () => {

    const req = {
        method: "GET",
        query: {
            ticker: "TSLA"
        }
    };

    const firstResponse = createResponse();
    const secondResponse = createResponse();

    await handler(req, firstResponse);
    await handler(req, secondResponse);

    expect(firstResponse.status)
        .toHaveBeenCalledWith(200);

    expect(secondResponse.status)
        .toHaveBeenCalledWith(200);

    expect(fetch)
        .toHaveBeenCalledTimes(1);

    expect(secondResponse.json.mock.calls[0][0])
        .toEqual(firstResponse.json.mock.calls[0][0]);

});

// PRUEBA 7: Caducidad de caché

it("Consulta Massive cuando caduca la caché", async () => {

    const startTime = 1000000;

    const clock = vi.spyOn(Date, "now")
        .mockReturnValue(startTime);

    const req = {
        method: "GET",
        query: {
            ticker: "TSLA"
        }
    };

    const firstResponse = createResponse();

    await handler(req, firstResponse);

    expect(firstResponse.status)
        .toHaveBeenCalledWith(200);

    expect(fetch)
        .toHaveBeenCalledTimes(1);

    clock.mockReturnValue(
        startTime + 899999
    );

    const cachedResponse = createResponse();

    await handler(req, cachedResponse);

    expect(cachedResponse.status)
        .toHaveBeenCalledWith(200);

    expect(fetch)
        .toHaveBeenCalledTimes(1);

    clock.mockReturnValue(
        startTime + 900000
    );

    const expiredResponse = createResponse();

    await handler(req, expiredResponse);

    expect(expiredResponse.status)
        .toHaveBeenCalledWith(200);

    expect(fetch)
        .toHaveBeenCalledTimes(2);

});

// PRUEBA 8: No almacenar errores

it("No almacena respuestas fallidas en caché", async () => {

    fetch.mockRejectedValueOnce(
        new Error("Error de conexión")
    );

    const req = {
        method: "GET",
        query: {
            ticker: "TSLA"
        }
    };

    const firstResponse = createResponse();
    const secondResponse = createResponse();
    const thirdResponse = createResponse();

    await handler(req, firstResponse);

    expect(firstResponse.status)
        .toHaveBeenCalledWith(502);

    await handler(req, secondResponse);

    expect(secondResponse.status)
        .toHaveBeenCalledWith(200);

    await handler(req, thirdResponse);

    expect(thirdResponse.status)
        .toHaveBeenCalledWith(200);

    expect(fetch)
        .toHaveBeenCalledTimes(2);

    expect(thirdResponse.json.mock.calls[0][0])
        .toEqual(secondResponse.json.mock.calls[0][0]);

});

});
