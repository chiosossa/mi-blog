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
