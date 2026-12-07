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

## Registro automático por nombre · 30 de noviembre de 2026

El escritorio y las tres actividades principales muestran «Bienvenido a OS1» y piden únicamente nombre y apellido. La sesión acompaña al alumno al abrir los juegos. «Cambiar alumno» abre de nuevo la bienvenida y separa sus partidas y logros. Los archivos y registros anónimos anteriores se conservan, pero no se atribuyen automáticamente a un niño.

Punto Mágico guarda dibujo, siguiente punto y logros; El Establo guarda campo, animales colocados y campos terminados; Tangram conserva figura, posición de las piezas, letras escritas y figuras terminadas. El punto de continuación se recupera en la misma computadora y navegador al usar el mismo nombre. La base del profesor reúne logros de distintas computadoras por nombre, pero no entrega expedientes solo por conocer un nombre. Usar nombres completos para distinguir alumnos.

Se reutiliza el servicio privado de Google existente, con pestañas separadas `OS1_Resumen`, `OS1_Envios`, `OS1_Avance` y `OS1_Accesos`. No se cambia el acceso a la hoja ni se modifica el registro de cuarto o quinto. El frontend muestra confirmación solo tras respuesta del servidor; los envíos pendientes se conservan localmente y se reintentan. Los reenvíos no duplican logros, y las secuencias evitan que un envío viejo reemplace al nuevo. No se generan calificaciones oficiales.

Las copias históricas `escritorio.html` y `actividades/puntos-avanzados/` se mantienen intactas como material anterior; el registro nominal corresponde a las tres actividades principales.

Verificación: `node tests/registro-backend.cjs`; alta y avance de alumno ficticio en la nube, reenvío idempotente, recuperación de Punto Mágico en el punto 4, logro del zorrito separado de otro alumno, recuperación de letras en Tangram y verificación en la hoja privada.

## Reinicio general

El botón «Reiniciar juegos», junto al nombre en el escritorio y las tres actividades, pide confirmación y reinicia Punto Mágico, El Establo y Tangram para el alumno actual. Conserva su identidad y las secuencias de envío, no afecta a otros alumnos ni a los archivos históricos y no borra avances ya recibidos por el profesor. Antes de reiniciar envía lo pendiente; si no llega confirmación, mantiene la partida y permite reintentar. Conserva los tres últimos respaldos locales de reinicio por perfil.

Prueba específica: `node tests/reset.cjs` (identidad, secuencias, aislamiento, respaldo, bloqueo con pendientes y almacenamiento no disponible). Prueba en navegador: cancelar conserva el logro; confirmar reinicia los logros locales y el primer punto manteniendo el mismo alumno, desde escritorio y juego.

## PixelPaint guiado · Primero de primaria

Tablero de 18 × 18 y diez dibujos sorpresa. Verde = clic izquierdo; amarillo
= clic derecho. Un solo cuadro iluminado a la vez. Un clic incorrecto
da una indicación sin cambiar el tablero. Los niveles 1 y 2 practican cada
botón por separado; después se combinan. Al completar los diez se habilita
Dibujo libre y el primer estanque. Los dibujos conservan su avance y se juegan sin prisa.

En los niveles 11 a 15 aparece un solo pato en el tablero. Cambia de casilla tras un acierto o al vencer su ventana de 2, 1.8, 1.55, 1.3 o 1.05 segundos, respectivamente. Cada estanque requiere 4, 5, 6, 7 u 8 aciertos. El primero practica el botón izquierdo, el segundo el derecho y los últimos tres alternan. Fallar no resta puntos y no hay límite total. El expediente local cuenta las 15 misiones.

Se abre desde el botón principal del escritorio. Usa la sesión existente de
OS1 y guarda el avance de esta actividad por perfil en el navegador, incluido
en el expediente local. El registro general sigue funcionando, pero los
resultados de PixelPaint no se envían a la hoja del profesor. No requiere
cambiar Apps Script. Las demás actividades y sus claves se conservan.
