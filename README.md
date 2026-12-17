# Árbol de Navidad

Aplicación hecha con React y Vite que dibuja un árbol de Navidad con cuadrados de colores. Un botón MAGIA enciende y apaga unas luces en la copa.

## Qué contiene

* Copa verde de 7 filas que se estrecha hacia arriba: 1, 3, 3, 5, 5, 7 y 7 cuadrados.
* Tronco marrón de 5 de alto por 3 de ancho.
* Maceta gris oscuro de 2 de alto por 5 de ancho.
* Botón MAGIA debajo del árbol. Al pulsarlo, 12 cuadrados de la copa pasan a amarillo con borde amarillo oscuro y aparece el título "¡FELIZ NAVIDAD 2026!" sobre el árbol. Al volver a pulsar se apagan y el título se oculta.

El código está en `src`. `App.jsx` guarda con `useState` si la magia está activada y cambia el título de la pestaña con `useEffect`. Los cuatro componentes están en `src/Components`: `Copa.jsx`, `Tronco.jsx`, `Maceta.jsx` y `Boton.jsx`.

## Cómo iniciarla

Necesitas Node.js instalado. Desde la carpeta del proyecto:

```
npm install
npm run dev
```

Abre en el navegador la dirección que muestre Vite, normalmente http://localhost:5173.
