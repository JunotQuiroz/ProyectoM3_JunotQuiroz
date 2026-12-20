
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from "vitest";

import { getStockData, formatStockSessionDate } from "../src/stock-service.js";

const mockStockData = {
  ticker: "TSLA",
  company: "Tesla, Inc.",
  currency: "USD",
  open: 248,
  close: 250.5,
  high: 253,
  low: 245,
  volume: 1000000,
  change: 2.5,
  changePercent: 1.008,
  source: "Massive",
};

describe("Servicio bursátil del frontend", () => {
  let fetchMock;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Obtiene correctamente los datos de TSLA", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => mockStockData,
    });

    const result = await getStockData();

    expect(result).toEqual(mockStockData);

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/stocks?ticker=TSLA",
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      }
    );
  });

  it("Normaliza el símbolo bursátil", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => mockStockData,
    });

    const result = await getStockData(" tsla ");

    expect(result.ticker).toBe("TSLA");

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/stocks?ticker=TSLA",
      expect.any(Object)
    );
  });

  it("Rechaza un símbolo bursátil vacío", async () => {
    await expect(getStockData("   ")).rejects.toThrow(
      "El símbolo bursátil es obligatorio."
    );

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("Gestiona errores HTTP con mensaje del backend", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => ({
        error: "Servicio no disponible",
      }),
    });

    await expect(getStockData()).rejects.toThrow(
      "Servicio no disponible"
    );
  });

  it("Gestiona errores HTTP sin mensaje del backend", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => null,
    });

    await expect(getStockData()).rejects.toThrow(
      "No fue posible obtener información bursátil."
    );
  });

  it("Rechaza un ticker incorrecto en la respuesta", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        ...mockStockData,
        ticker: "ABC",
      }),
    });

    await expect(getStockData()).rejects.toThrow(
      "La información bursátil recibida no es válida."
    );
  });

  it("Rechaza un precio de cierre inválido", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        ...mockStockData,
        close: "250.50",
      }),
    });

    await expect(getStockData()).rejects.toThrow(
      "La información bursátil recibida no es válida."
    );
  });

  it("Rechaza una respuesta nula", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => null,
    });

    await expect(getStockData()).rejects.toThrow(
      "La información bursátil recibida no es válida."
    );
  });

  it("Gestiona errores de conexión", async () => {
    fetchMock.mockRejectedValue(
      new Error("Error de conexión")
    );

    await expect(getStockData()).rejects.toThrow(
      "Error de conexión"
    );
  });

  it("Rechaza una respuesta JSON inválida", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => {
        throw new SyntaxError("JSON inválido");
      },
    });

    await expect(getStockData()).rejects.toThrow(
      SyntaxError
    );
  });
});

describe("Fecha de sesión bursátil", () => {

    it("Obtiene la fecha correcta de la sesión", () => {

        expect(
            formatStockSessionDate(1797559200000)
        ).toBe("18 dic 2026");

    });

    it("Reconoce una sesión que comienza el domingo", () => {

        const timestamp = Date.parse("2026-12-07T02:00:00Z");

        expect(
            formatStockSessionDate(timestamp)
        ).toBe("7 dic 2026");

    });

    it("Conserva las fechas anteriores al cambio de horario bursátil", () => {

        const timestamp = Date.parse("2026-12-04T05:00:00Z");

        expect(
            formatStockSessionDate(timestamp)
        ).toBe("4 dic 2026");

    });

    it("Controla timestamps inválidos", () => {

        expect(formatStockSessionDate(null)).toBeNull();
        expect(formatStockSessionDate(undefined)).toBeNull();
        expect(formatStockSessionDate(NaN)).toBeNull();
        expect(formatStockSessionDate(Infinity)).toBeNull();

    });

});