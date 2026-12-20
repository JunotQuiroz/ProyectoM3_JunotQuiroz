
export async function getStockData(ticker = "TSLA") {
  const symbol = String(ticker).trim().toUpperCase();

  if (!symbol) {
    throw new Error("El símbolo bursátil es obligatorio.");
  }

  const response = await fetch(
    `/api/stocks?ticker=${encodeURIComponent(symbol)}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.error || "No fue posible obtener información bursátil."
    );
  }

  if (
    !data ||
    data.ticker !== symbol ||
    !Number.isFinite(data.close)
  ) {
    throw new Error("La información bursátil recibida no es válida.");
  }

  return data;
}

export function formatStockSessionDate(timestamp) {

    if (!Number.isFinite(timestamp)) {

        return null;

    }

    const offset = 3 * 60 * 60 * 1000;

    const date = new Date(timestamp + offset);

    if (Number.isNaN(date.getTime())) {

        return null;

    }

    return new Intl.DateTimeFormat("es-MX", {

        dateStyle: "medium",

        timeZone: "America/New_York"

    }).format(date);

}