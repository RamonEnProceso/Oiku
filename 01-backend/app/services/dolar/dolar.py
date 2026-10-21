import json
import re
import requests

URL = "https://www.dolarito.ar/cotizacion/dolar-hoy"

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    "Accept-Language": "es-ES,es;q=0.9",
}


def obtener_html_raw(url: str) -> str:
    response = requests.get(url, headers=HEADERS, timeout=15)
    response.raise_for_status()
    return response.text


def extraer_categorias_dolar(html_content: str) -> dict:
    if not isinstance(html_content, str):
        raise TypeError(
            f"Se requiere 'str', pero se recibió '{type(html_content).__name__}'."
        )

    match = re.search(r'\\"quotations\\"\s*:\s*\{|"quotations"\s*:\s*\{', html_content)

    if not match:
        raise ValueError(
            "Falla de extracción: No se encontró la clave 'quotations' en el documento HTML."
        )

    start_idx = match.end() - 1

    open_brackets = 0
    end_idx = -1

    for i in range(start_idx, len(html_content)):
        char = html_content[i]
        if char == "{":
            open_brackets += 1
        elif char == "}":
            open_brackets -= 1
            if open_brackets == 0:
                end_idx = i + 1
                break

    if end_idx == -1:
        raise ValueError(
            "Falla de sintaxis: Estructura de llaves desbalanceada dentro del payload."
        )

    json_raw = html_content[start_idx:end_idx].replace(r'\"', '"')

    try:
        quotations_data = json.loads(json_raw)

        categorias_extraidas = {}
        for categoria, datos in quotations_data.items():
            if isinstance(datos, dict):
                categorias_extraidas[categoria] = {
                    "nombre": datos.get("name"),
                    "compra": datos.get("buy"),
                    "venta": datos.get("sell"),
                    "timestamp": datos.get("timestamp"),
                }
            else:
                categorias_extraidas[categoria] = datos

        return categorias_extraidas

    except json.JSONDecodeError as e:
        raise RuntimeError(
            f"Falla crítica al deserializar la estructura JSON: {e}"
        )
        

def devolver_dolares() -> dict:
    try:
            html_raw = obtener_html_raw(URL)
            cotizaciones = extraer_categorias_dolar(html_raw)
            return cotizaciones
    except Exception as err:
        return None


def devolver_dolarOficial_venta() -> int:
    try:
        dolares = devolver_dolares()
        if dolares:
            return int(dolares["oficial"]["venta"])
    except Exception as err:
        return -1

if __name__ == "__main__":
    print(f"Dolar oficial: {devolver_dolarOficial_venta()}")