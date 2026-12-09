# plotty works — guía rápida

## Qué editar
- **productos.js** → tus productos y tus datos de pago (QR, banco, WhatsApp).
- **articulos.js** → tus artículos del blog.
- Archivos GRATIS → carpeta **descargas/**. Imágenes y tu QR → carpeta **img/**.

## Formas de pago (Fri, Banco Industrial...)
1. En `productos.js`, dentro de `PAGO.metodos`, cada bloque es una forma de pago (nombre, QR, enlace, texto del botón).
2. Para agregar otra, copia un bloque `{ ... }` y cambia los datos. El cliente elige con pestañas.
3. En el producto pon el precio y deja `enlacePago: ""` y `archivo: ""`.
4. Cuando te llegue un comprobante por Instagram, revisa el pago y envía el archivo.

## ⚠️ Importante
- El repositorio es PÚBLICO: **nunca subas aquí los archivos de pago**. Guárdalos en tu teléfono o Google Drive.
- Si un producto pasa de gratis a pago, **borra su archivo de `descargas/`**.

## Plotty Closet (la app de ropa)
- **Precio de lanzamiento:** Q49 hasta el 31 de diciembre de 2026 (en `productos.js`: `precio`, `precioNormal` y `promoHasta`; en la app, al final de `plotty-closet/index.html`). Desde el 1 de enero la tienda y la app muestran Q69 solas.
- Para **ocultar o mostrar** Plotty Closet en la tienda: en `productos.js` cambia `oculto: true` (oculto) o `oculto: false` (visible).
- La app está en la carpeta **plotty-closet/**. Enlace: `https://chiosossa.github.io/mi-blog/plotty-closet/`
- Es gratis hasta **12 prendas**. Para usar prendas ilimitadas se paga **Q69** en la tienda (Fri o BI), igual que los planners.
- Cuando te llegue el comprobante, envía **un código** de tu lista privada `Codigos Plotty Closet.txt` y anota a quién se lo diste.
- ⚠️ Esa lista **nunca** se sube aquí. La app solo guarda una huella de cada código, no el código.
- Si cambias `plotty-closet/index.html`, abre `plotty-closet/sw.js` y sube la versión (`plotty-closet-v1` → `v2`) para que los teléfonos reciban el cambio.
- Las fotos de cada persona se guardan solo en su teléfono. En "Mi armario" pueden descargar un respaldo.

## Cuánta gente usa Plotty Closet (contador)
- El contador es **GoatCounter** (goatcounter.com). Ahí ves cuántas personas abren la app, desde qué país y qué celular.
- El nombre de tu cuenta va en `plotty-closet/index.html`, en la línea `const CONTADOR='';` (ej. `const CONTADOR='plottycloset';`). Si está vacío, no se cuenta nada.
- En el panel verás:
  - `/plotty-closet/` → la abrieron desde el navegador.
  - `/plotty-closet/abierta-desde-icono` → la abrieron desde el ícono (la tienen instalada).
  - `instalada` → cuántos teléfonos la instalaron (cuenta 1 vez por teléfono).
  - `desbloqueada` → cuántos teléfonos pusieron un código válido (1 vez por teléfono).
- Solo cuenta desde que se activó el contador; lo anterior no se puede recuperar.
