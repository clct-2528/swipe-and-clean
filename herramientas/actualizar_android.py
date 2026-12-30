#!/usr/bin/env python3
"""Publica una versión nueva de Android: copia el .apk y cambia android.json y los botones.

Uso: python3 herramientas/actualizar_android.py ruta/a/la.apk VERSION CODIGO "Novedades"
"""
import datetime, json, pathlib, re, shutil, sys

BASE = "https://clct-2528.github.io/swipe-and-clean/"
RAIZ = pathlib.Path(__file__).resolve().parent.parent

def main(apk, version, codigo, novedades):
    archivo = RAIZ / "android.json"
    if archivo.exists() and json.loads(archivo.read_text(encoding="utf-8"))["versionCode"] >= int(codigo):
        sys.exit("El código de versión tiene que ser mayor que el publicado: si no, Android no actualiza.")
    nombre = f"SwipeAndClean-{version}-{codigo}.apk"
    shutil.copyfile(apk, RAIZ / "descargas" / nombre)
    archivo.write_text(json.dumps({
        "version": version,
        "versionCode": int(codigo),
        "date": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "downloadURL": f"{BASE}descargas/{nombre}",
        "size": pathlib.Path(apk).stat().st_size,
        "localizedDescription": novedades,
    }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for pagina in (RAIZ / "index.html", RAIZ / "en" / "index.html"):
        html = pagina.read_text(encoding="utf-8")
        pagina.write_text(re.sub(r"descargas/SwipeAndClean-[\w.-]+\.apk", f"descargas/{nombre}", html), encoding="utf-8")
    print(f"Lista la versión {version} ({codigo}) para Android.")

if __name__ == "__main__":
    if len(sys.argv) != 5:
        sys.exit(__doc__)
    main(*sys.argv[1:])
