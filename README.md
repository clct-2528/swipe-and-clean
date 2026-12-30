# Swipe & Clean: página de descarga

La página está en https://clct-2528.github.io/swipe-and-clean/

Para publicar una versión nueva:

    python3 herramientas/actualizar.py ruta/a/la.ipa "Qué cambió"

El número de versión o de compilación tiene que subir, y el identificador de la app no puede cambiar.
La página lee `apps.json` para mostrar la versión y armar los botones de descarga.
