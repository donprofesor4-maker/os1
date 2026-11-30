# DonProfesor OS1 · Primero de primaria

Publicado en https://donprofesor4-maker.github.io/os1/ mediante GitHub Pages, rama main.

## Clase del lunes 30 de noviembre de 2026

Abrir el escritorio y elegir Punto Mágico. Diez niveles disponibles sin bloqueo; los primeros son: Explorador (zorrito, 10 puntos), Investigador (cohete, 14), Experto (dinosaurio, 18). Clic izquierdo secuencial, líneas, ilustración en color y estrella al completar. Sin tiempo límite; sonido apagado al abrir. Enter o espacio también activa un punto. Reiniciar repite el nivel. El progreso parcial se recupera al recargar.

El Establo se conserva desde `donprofesor4-maker/ejmouse` (copia del 29 de noviembre). Tangram y teclado desde `donprofesor4-maker/tangram-primero`. Ambas copias añaden regreso al escritorio. Pentagrama no fue localizado: su ficha indica enlace pendiente; no se sustituye por Tangram.

## Conservación

- `escritorio.html`: escritorio anterior íntegro.
- `actividades/puntos-avanzados/`: diez retos originales íntegros, con sus claves de progreso anteriores.
- `actividades/puntos/`: diez niveles con dificultad gradual. Claves locales independientes `donprofesor-os1-puntos-v2` y `os1-puntos-session`.

## Extensión y expediente

Añadir juegos al registro `ACTIVITIES` en `os1.js`: id estable, título, icono, descripción, ruta y habilidad. Los enlaces de las fichas registran visitas. El expediente local se consulta y exporta desde el escritorio. No contiene nombres ni certifica la terminación de juegos externos. Las recompensas y visitas pertenecen al navegador, no a alumnos individuales. No se envían a un servidor. Si el almacenamiento está bloqueado, se permite jugar con aviso.

HTML/CSS/JS sin dependencias externas ni instalación. Servir la carpeta con cualquier servidor estático para pruebas. La primera carga requiere acceso al sitio; no se instala un modo offline.

## Ampliación de dificultad gradual

Diez retos: zorrito 10, cohete 14, dinosaurio 18, pez 20 y velero 22 (izquierdo); mariposa 24, castillo 26 y casita 28 (derecho); estrella 30 y robot 32 (alternados). Todos disponibles para que el profesor elija sin bloqueos. El modo Explorador conserva la pista del siguiente punto. Ratón visible permanente, amarillo a la izquierda y morado a la derecha, con texto explícito. Enter/espacio equivale al izquierdo y Shift+Enter/espacio al derecho. Sin tiempo límite ni penalización. Se conservan las mismas claves de progreso para no perder los tres logros anteriores.
