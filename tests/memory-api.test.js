
// ========================================
// MENTOR CLUB - PRUEBAS DE MEMORIA EN API
// ========================================

import {
    test,
    expect,
    vi,
    beforeEach,
    afterEach
} from "vitest";

import handler from "../api/functions.js";

// ========================================
// 1. Configurar el entorno de pruebas
// ========================================

beforeEach(() => {

    vi.stubEnv("GEMINI_API_KEY", "test-api-key");
    vi.stubEnv("GEMINI_MODEL", "test-model");

    // Simular una respuesta de Gemini

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({

        ok: true,

        json: async () => ({
            candidates: [
                {
                    content: {
                        parts: [
                            {
                                text: "Respuesta simulada"
                            }
                        ]
                    }
                }
            ]
        })

    }));

});

afterEach(() => {

    vi.unstubAllGlobals();
    vi.unstubAllEnvs();

});

// ========================================
// 2. Simular petición y respuesta HTTP
// ========================================

async function executeRequest(body) {

    const req = {
        method: "POST",
        body
    };

    const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn().mockReturnThis(),
        setHeader: vi.fn()
    };

    await handler(req, res);

    return res;

}

// ========================================
// 3. Aceptar un historial de 14 mensajes
// ========================================

test("Envía el historial completo a Gemini", async () => {

    const history = [];

    for (let i = 1; i <= 7; i++) {

        history.push(
            { role: "user", text: `Pregunta ${i}` },
            { role: "model", text: `Respuesta ${i}` }
        );

    }

    const res = await executeRequest({
        message: "Nueva pregunta",
        mentorId: "elon-musk",
        history
    });

    expect(res.status).toHaveBeenCalledWith(200);

    expect(fetch).toHaveBeenCalledTimes(1);

    const requestOptions = fetch.mock.calls[0][1];

    const body = JSON.parse(requestOptions.body);

    const expectedContents = [
        ...history.map(item => ({
            role: item.role,
            parts: [{ text: item.text }]
        })),
        {
            role: "user",
            parts: [{ text: "Nueva pregunta" }]
        }
    ];

    expect(body.contents).toHaveLength(15);

    expect(body.contents).toEqual(expectedContents);

});

// ========================================
// 4. Rechazar historiales impares
// ========================================

test("Rechaza historiales incompletos", async () => {

    const res = await executeRequest({
        message: "Hola",
        mentorId: "tony-stark",
        history: [
            { role: "user", text: "Pregunta anterior" }
        ]
    });

    expect(res.status).toHaveBeenCalledWith(400);

    expect(fetch).not.toHaveBeenCalled();

});

// ========================================
// 5. Rechazar roles incorrectos
// ========================================

test("Rechaza roles fuera de orden", async () => {

    const res = await executeRequest({
        message: "Hola",
        mentorId: "bruce-wayne",
        history: [
            { role: "model", text: "Respuesta" },
            { role: "user", text: "Pregunta" }
        ]
    });

    expect(res.status).toHaveBeenCalledWith(400);

    expect(fetch).not.toHaveBeenCalled();

});

// ========================================
// 6. Rechazar conversaciones demasiado largas
// ========================================

test("Rechaza conversaciones superiores al límite", async () => {

    const res = await executeRequest({
        message: "Hola",
        mentorId: "elon-musk",
        history: [
            { role: "user", text: "Pregunta" },
            { role: "model", text: "a".repeat(100000) }
        ]
    });

    expect(res.status).toHaveBeenCalledWith(413);

    expect(fetch).not.toHaveBeenCalled();

});

// ========================================
// 7. Aceptar el límite exacto
// ========================================

test("Acepta conversaciones en el límite permitido", async () => {

    const res = await executeRequest({
        message: "Nuevo",
        mentorId: "elon-musk",
        history: [
            { role: "user", text: "Hola" },
            { role: "model", text: "a".repeat(99991) }
        ]
    });

    expect(res.status).toHaveBeenCalledWith(200);

    expect(fetch).toHaveBeenCalledTimes(1);

});
