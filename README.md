# Swipe & Clean: página de descarga

La página está en https://clct-2528.github.io/swipe-and-clean/

Para publicar una versión nueva:

    python3 herramientas/actualizar.py ruta/a/la.ipa "Qué cambió"
    python3 herramientas/actualizar_android.py ruta/a/la.apk VERSION CODIGO "Qué cambió"

El número de versión o de compilación tiene que subir, y el identificador de la app no puede cambiar.
La página lee `apps.json` (iPhone) y `android.json` para mostrar la versión y armar los botones de descarga.

Si cambiás `pagina.js` o `estilo.css`, cambiá también el `?v=` en `index.html` y `en/index.html`.
Si no, quien haya entrado hace poco ve la página nueva con el código viejo.
