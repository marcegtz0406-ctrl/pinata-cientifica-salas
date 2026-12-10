# La Piñata Científica · Posada Científica y Cultural (SECTEI · IEMS)

Juego de realidad virtual para Meta Quest 3 / 3S. Funciona desde el navegador del visor y no hay que instalar nada.

**Nuevo: salas de 3 jugadores.** Los 3 rompen la misma piñata entre todos y luego compiten por los mismos dulces y la misma fruta. Gana quien junte más puntos. Si hay empate, juegan un desempate solo los empatados.

Con 6 visores se arman **2 salas**: Sala A (3 visores) y Sala B (3 visores).

---

## 1. Subirlo a GitHub Pages (o actualizarlo)

Sube **todos** los archivos de esta carpeta (no la carpeta):
`index.html`, `juego.js`, `red.js`, `marcador.html`, `sw.js`, `manifest.webmanifest`, `icono-192.png`, `icono-512.png`

- **Si ya lo tenías subido:** en tu repositorio haz clic en **Add file → Upload files**, arrastra todos los archivos (reemplazan a los viejos) y haz clic en **Commit changes**. Espera 1 o 2 minutos.
- **Si es la primera vez:** sigue los pasos de siempre (New repository → uploading an existing file → Settings → Pages → `main` / root → Save).

Tu link será: `https://TU-USUARIO.github.io/pinata-cientifica/`

> ⚠️ Los visores guardan una copia del juego. Después de actualizar, abre el link en cada visor, **recarga la página 2 veces** y revisa que aparezcan los botones **Sala A / Sala B / Sala C**.

## 2. Configurar cada visor (una sola vez)

En la portada del juego, en **"Este visor es:"**:

| Visor | Sala | Jugador |
|---|---|---|
| 1 | Sala A | Jugador 1 · Rojo |
| 2 | Sala A | Jugador 2 · Azul |
| 3 | Sala A | Jugador 3 · Verde |
| 4 | Sala B | Jugador 1 · Rojo |
| 5 | Sala B | Jugador 2 · Azul |
| 6 | Sala B | Jugador 3 · Verde |

- Se queda guardado en el visor. Pega una etiqueta en cada visor (ej. "A-1 Rojo").
- Debajo de los botones debe decir **"Conectado"**.
- Si dentro del juego aparece **"¡OJO! Otro visor también es J2"**, dos visores tienen el mismo número: corrige uno.
- **Individual** = el juego de siempre, una persona sola.

## 3. Internet (necesario para jugar en sala)

- Los visores se conectan por internet a un servidor público gratuito. **No** tienen que estar en el mismo wifi; solo necesitan internet.
- Lo más seguro: **un celular con datos compartiendo internet (hotspot)** y los 6 visores conectados a ese wifi. Algunos wifi escolares bloquean este tipo de conexión.
- **Si se va el internet, el juego no se traba:** ese visor sigue jugando en modo individual. En el panel de la izquierda dirá *"Sin internet: juego individual"*.

## 4. Cómo se juega una ronda en sala (90 segundos)

| Etapa | Qué pasa |
|---|---|
| Lobby | Cada jugador aprieta el **gatillo** cuando está listo. A la izquierda ve un panel con los 3 jugadores. La ronda empieza cuando **los 3 están listos**, o **20 s después** del primero que estuvo listo (el que no alcanzó, espera la siguiente). |
| 3, 2, 1 | Cuenta regresiva al mismo tiempo en los 3 visores. |
| Piñata | **Todos golpean la misma piñata.** Se necesitan 18 golpes entre los 3 (cuenta los golpes de todos). Cuando otro jugador golpea, la piñata se mueve y aparece su nombre. Se ven los palos de los demás en su color. |
| ¡Se rompió! | Gravedad de la Luna: todo cae más lento. |
| Dulces y fruta | Los controles se vuelven ollas. **Caen los mismos dulces y frutas para los 3**: si otro los atrapa primero, desaparecen. Las ollas de colores son las de los otros jugadores. Colación, chocolate, caramelo, tamarindo y frutas = +1. **Estrella dorada = +3.** |
| Resultado | Todos ven la tabla: 1º, 2º, 3º y el ganador. |
| Empate | Si los primeros lugares empatan: **desempate de 30 s solo para los empatados** (solo atrapar). Los demás lo ven en vivo desde su visor. Si vuelven a empatar, se repite (máximo 3 veces). |
| Fin | A los 15 s vuelve solo al lobby para los siguientes jugadores. |

**Reinicio de emergencia:** mantén apretados los **dos botones laterales (grip)** por 2 segundos.

## 5. Pantalla de marcador (opcional, para el público)

En una laptop o pantalla con internet abre:
`https://TU-USUARIO.github.io/pinata-cientifica/marcador.html`

Muestra las salas en vivo: quién está conectado, los puntos de cada jugador en tiempo real y el ganador.

## 6. Seguridad ⚠️

Los jugadores **no** deben estar juntos en la vida real. Aunque en el juego comparten la piñata, cada uno juega en **su propio espacio**: deja **al menos 2 metros** entre jugadores y configura el límite (Guardian) en modo **estacionario**. Los palos y ollas de colores que ven de los otros son virtuales.

## 7. Prueba esta noche (10 minutos)

1. Configura 2 o 3 visores como Sala A con jugadores distintos.
2. Conéctalos al mismo hotspot que usarás mañana.
3. Entra a VR en todos y aprieta el gatillo: deben arrancar juntos.
4. Golpea la piñata en un visor y revisa que se mueva en los otros.
5. Abre `marcador.html` en una laptop y revisa que aparezcan los puntos.

## 8. Ajustes por link (opcional)

Agrega esto al final del link:

- `?duracion=60`: ronda más corta (lo normal es 90).
- `?golpes=6`: piñata más fácil (en sala se suman 4 golpes por cada jugador extra).
- `?desempate=20`: desempate más corto (lo normal es 30).
- Se pueden combinar: `?duracion=75&desempate=20`

> Si usas ajustes, ponlos **igual en los 3 visores de la sala**.

## 9. Probar en la computadora

Abre el link en Chrome y elige **"Probar en la computadora"**. Mueve el mouse rápido sobre la piñata para golpearla y pon la olla debajo de lo que cae. Para probar una sala, abre 3 ventanas de Chrome, cada una con un jugador distinto: `?sala=A&jugador=1`, `?sala=A&jugador=2`, `?sala=A&jugador=3`.
