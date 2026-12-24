# Santa "impresora de punto": animación

## Intención
Mostrar la idea de cómo Santa entrega todos los regalos a medianoche: sigue el
meridiano de las 12 como el cabezal de una impresora. No es una simulación
física: Santa es mágico.

## Etapa 1 (esta): mapa plano
- Una sola página HTML autocontenida (`santa/index.html`), sin conexión.
- Por cada minuto: cargar en el Polo Norte, bajar al Polo Sur, subir, esperar a
  que el meridiano avance 0.25°. 1,440 pasadas, desde la línea de fecha al oeste.
- Casas repartidas según población de ciudades; se encienden al recibir regalo.
- Lupa sobre la franja actual (en el mapa completo mide menos de un píxel).
- Cámara lenta y rápida, pausa, barra de tiempo, panel de cifras.

## Etapa 2 (después)
Globo 3D en lugar del mapa, que rota para seguir a Santa.

## Fuera de alcance
Física, realismo, cifras exactas.

## Enfoques considerados
Mapa plano web (elegido primero), globo web (etapa 2), video en Python (sin
interactividad).
