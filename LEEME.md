# Mi Blog — guía rápida

## Qué editar
- **productos.js** → tus productos (título, descripción, imagen, precio, archivo, enlace de pago).
- **articulos.js** → tus artículos del blog.
- Archivos gratis → carpeta **descargas/**. Imágenes → carpeta **img/**.

## Pasar un producto de GRATIS a DE PAGO
1. Sube el archivo a tu plataforma de pago (Gumroad, Hotmart, Payhip, Stripe, Mercado Pago…) y copia el enlace.
2. En `productos.js` cambia `precio: 0` por el precio, pega el enlace en `enlacePago` y deja `archivo: ""`.
3. **Borra el archivo de la carpeta `descargas/`** (si no, el enlace antiguo seguiría funcionando).
4. Vuelve a publicar la web.

## Publicarlo gratis
Arrastra la carpeta entera a https://app.netlify.com/drop (o usa GitHub Pages / Cloudflare Pages).
