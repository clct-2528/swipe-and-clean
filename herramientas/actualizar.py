#!/usr/bin/env python3
"""Publica una versión nueva: copia el .ipa y la agrega primera en apps.json y en los botones.

Uso: python3 herramientas/actualizar.py ruta/a/la.ipa "Qué cambió"
"""
import datetime, json, pathlib, plistlib, re, shutil, sys, zipfile

BASE = "https://clct-2528.github.io/swipe-and-clean/"
RAIZ = pathlib.Path(__file__).resolve().parent.parent

def main(ipa, novedades):
    ipa = pathlib.Path(ipa)
    with zipfile.ZipFile(ipa) as z:
        ruta = next(n for n in z.namelist() if re.fullmatch(r"Payload/[^/]+\.app/Info\.plist", n))
        info = plistlib.loads(z.read(ruta))
    version, build = info["CFBundleShortVersionString"], info["CFBundleVersion"]

    archivo = RAIZ / "apps.json"
    fuente = json.loads(archivo.read_text(encoding="utf-8"))
    app = fuente["apps"][0]
    if info["CFBundleIdentifier"] != app["bundleIdentifier"]:
        sys.exit("El identificador de la app cambió: los celulares no la tomarían como actualización.")
    if any((v["version"], v["buildVersion"]) == (version, build) for v in app["versions"]):
        sys.exit(f"La versión {version} ({build}) ya está publicada. Hay que subir el número.")

    nombre = f"SwipeAndClean-{version}-{build}.ipa"
    shutil.copyfile(ipa, RAIZ / "descargas" / nombre)
    app["appPermissions"] = {
        "entitlements": [],
        "privacy": {k: v for k, v in info.items() if k.endswith("UsageDescription")},
    }
    app["versions"].insert(0, {
        "version": version,
        "buildVersion": build,
        "date": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "localizedDescription": novedades,
        "downloadURL": f"{BASE}descargas/{nombre}",
        "size": ipa.stat().st_size,
        "minOSVersion": info["MinimumOSVersion"],
    })
    archivo.write_text(json.dumps(fuente, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for pagina in (RAIZ / "index.html", RAIZ / "en" / "index.html"):
        html = pagina.read_text(encoding="utf-8")
        pagina.write_text(re.sub(r"descargas/SwipeAndClean-[\w.-]+\.ipa", f"descargas/{nombre}", html), encoding="utf-8")
    print(f"Lista la versión {version} ({build}).")

if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
