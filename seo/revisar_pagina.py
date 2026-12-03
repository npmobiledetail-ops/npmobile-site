#!/usr/bin/env python3
"""Revisora SEO de NP Mobile Detail.

Uso:  python3 seo/revisar_pagina.py archivo.html [otro.html ...]
Sale con código 0 si todas las páginas pasan las reglas automáticas, 1 si alguna falla.
Las reglas de criterio (tono, utilidad, no clonar páginas) están en seo/CRITERIOS.md
y se revisan a mano/por Claude además de este script.
"""
import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Zonas aprobadas: 15 millas alrededor del ZIP 32250
ZONAS_OK = {
    "jacksonville beach", "neptune beach", "atlantic beach", "ponte vedra beach", "ponte vedra",
    "palm valley", "nocatee", "sawgrass", "intracoastal west", "southside", "st. johns town center",
    "town center", "deerwood", "baymeadows", "mayport", "jacksonville",
}
TELEFONO_OK = "904-664-7220"
PROHIBIDO = [
    r"689[\s\-\.)]*270", r"\bGHL\b", r"high ?level", r"lead ?connector", r"ludicrous",
    r"\bchatgpt\b", r"\bai[- ]generated\b", r"years of experience", r"\d+\+? years in business",
    r"#1\b", r"best in (jacksonville|florida)", r"guarantee", r"\d{2,}\s*(reviews|5-star reviews)",
]


def precios_validos():
    js = (ROOT / "js" / "services.js").read_text(encoding="utf-8")
    bloque = js.split("details:")[0]
    nums = {int(n) for n in re.findall(r"(?:small|medium|large):\s*(\d+)", bloque)}
    return nums


class Lector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.h1 = 0
        self.title = ""
        self.meta_desc = None
        self.canonical = None
        self.jsonld = []
        self.links = []
        self.texto = []
        self._en = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self._en.append(tag)
        if tag == "h1":
            self.h1 += 1
        if tag == "meta" and a.get("name") == "description":
            self.meta_desc = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])
        if tag == "script" and a.get("type") == "application/ld+json":
            self.jsonld.append("")

    def handle_endtag(self, tag):
        if self._en and self._en[-1] == tag:
            self._en.pop()

    def handle_data(self, data):
        actual = self._en[-1] if self._en else ""
        if actual == "title":
            self.title += data
        elif actual == "script" and self.jsonld and data.strip().startswith(("{", "[")):
            self.jsonld[-1] += data
        elif actual not in ("script", "style"):
            self.texto.append(data)


def revisar(ruta):
    raw = Path(ruta).read_text(encoding="utf-8")
    p = Lector()
    p.feed(raw)
    texto = html.unescape(" ".join(p.texto))
    texto = re.sub(r"\s+", " ", texto).strip()
    errores, avisos = [], []

    # SEO técnico
    t = p.title.strip()
    if not t:
        errores.append("Falta <title>.")
    elif len(t) > 60:
        errores.append(f"Título de {len(t)} caracteres (máx. 60): {t}")
    if p.meta_desc is None:
        errores.append("Falta meta description.")
    elif len(p.meta_desc) > 155:
        errores.append(f"Meta description de {len(p.meta_desc)} caracteres (máx. 155).")
    if p.h1 != 1:
        errores.append(f"Debe haber exactamente 1 H1 (hay {p.h1}).")
    if not p.canonical or not p.canonical.startswith("https://npmobile.co/"):
        errores.append("Falta canonical a https://npmobile.co/...")
    if "/js/services.js" not in raw:
        errores.append("Falta <script src=\"/js/services.js\"> (sin eso no se sabe si el cliente llegó por Google).")
    if not any("#quiz-top" in l or "/booking" in l for l in p.links):
        errores.append("Falta enlace para reservar (/#quiz-top).")

    # Datos estructurados
    if not p.jsonld:
        errores.append("Faltan datos estructurados JSON-LD.")
    todo_ld = ""
    for bloque in p.jsonld:
        try:
            todo_ld += json.dumps(json.loads(bloque))
        except json.JSONDecodeError as e:
            errores.append(f"JSON-LD inválido: {e}")
    if p.jsonld:
        if "LocalBusiness" not in todo_ld and "AutoWash" not in todo_ld:
            errores.append("El JSON-LD no incluye LocalBusiness/AutoWash.")
        if "+1-904-664-7220" not in todo_ld:
            errores.append("El JSON-LD no tiene el teléfono +1-904-664-7220.")

    # Datos reales
    for patron in PROHIBIDO:
        m = re.search(patron, raw, re.I)
        if m:
            errores.append(f"Texto prohibido encontrado: '{m.group(0)}'")
    telefonos = set(re.findall(r"\(?\d{3}\)?[\s\-\.]\d{3}[\s\-\.]\d{4}", texto))
    for tel in telefonos:
        if re.sub(r"\D", "", tel) != "9046647220":
            errores.append(f"Teléfono no autorizado: {tel}")
    validos = precios_validos()
    for precio in re.findall(r"\$(\d{2,4})(?![\d,])", texto):
        if int(precio) not in validos:
            errores.append(f"Precio ${precio} no coincide con la lista de precios (js/services.js).")
    if re.search(r"sunday|friday", texto, re.I) and not re.search(r"monday through thursday and saturday", texto, re.I):
        avisos.append("Menciona viernes/domingo: confirmar que no promete atender esos días.")

    # Calidad
    palabras = len(re.findall(r"[A-Za-z][A-Za-z'\-]+", texto))
    if palabras < 600:
        errores.append(f"Solo {palabras} palabras (mínimo 600).")

    return palabras, errores, avisos


def main(rutas):
    falla = False
    for ruta in rutas:
        palabras, errores, avisos = revisar(ruta)
        estado = "APROBADA" if not errores else "RECHAZADA"
        print(f"\n== {ruta}: {estado} ({palabras} palabras)")
        for e in errores:
            print(f"  ERROR: {e}")
        for a in avisos:
            print(f"  AVISO: {a}")
        falla = falla or bool(errores)
    return 1 if falla else 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(sys.argv[1:]))
