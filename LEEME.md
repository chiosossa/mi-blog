# plotty works — guía rápida

## Qué editar
- **productos.js** → tus productos y tus datos de pago (QR, banco, WhatsApp).
- **articulos.js** → tus artículos del blog.
- Archivos GRATIS → carpeta **descargas/**. Imágenes y tu QR → carpeta **img/**.

## Cobrar con QR / depósito bancario
1. Sube la imagen de tu QR a la carpeta `img/` (ej. `img/mi-qr.png`).
2. En `productos.js`, rellena el bloque `PAGO`: `qr: "img/mi-qr.png"`, banco, titular, cuenta y tu `whatsapp`.
3. En el producto pon el precio y deja `enlacePago: ""` y `archivo: ""`.
4. Cuando te llegue un comprobante por WhatsApp, revisa el pago en tu banco y envía el archivo.

## ⚠️ Importante
- El repositorio es PÚBLICO: **nunca subas aquí los archivos de pago**. Guárdalos en tu teléfono o Google Drive.
- Si un producto pasa de gratis a pago, **borra su archivo de `descargas/`**.
