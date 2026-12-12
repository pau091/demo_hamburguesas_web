# Javi Burguer · Demo

Landing page de demostración para una hamburguesería ficticia.

## Secciones (navegación por pestañas)
Cada sección se abre con su botón; no se pasa de una a otra haciendo scroll. En celular hay una barra de pestañas abajo.
Al abrir cada pestaña aparece una capa de hamburguesa desde arriba.

1. **Inicio** (pan arriba y abajo): Javi (la mascota) saludando, título con efecto de fuego y estado "Abierto/Cerrado" en vivo.
2. **Menú** (carne): 14 productos con fotos reales, filtros por categoría y carrito que envía el pedido por WhatsApp.
3. **Nosotros** (kétchup): historia, puntos fuertes y cifras animadas.
4. **Ubicación y horarios** (mayonesa): mapa de Google, horario de la semana y contacto.

Fotos de comida: [Unsplash](https://unsplash.com/license) (uso libre, también comercial), guardadas en `assets/img/`.

## Configuración
En `js/main.js`, al inicio:
- `whatsapp`: número con indicativo, sin "+" (ej. `573001234567`). Si está vacío, WhatsApp deja elegir el contacto.
- `salesUrl`: link de la página de ventas (barra amarilla superior y pie de página).

## Publicar en GitHub Pages
1. Crear el repositorio público `javi-burguer-demo` en GitHub.
2. Subir esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Demo Javi Burguer"
   git branch -M main
   git remote add origin https://github.com/USUARIO/javi-burguer-demo.git
   git push -u origin main
   ```
3. En **Settings → Pages**: Source = *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
4. El link queda en: `https://USUARIO.github.io/javi-burguer-demo/`
