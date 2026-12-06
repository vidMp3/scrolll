# Desvelarse

Tarea 02 · *Un gesto, un verbo* · S10 Scroll y gesto.

> Escoge un verbo. Diseña una escena donde el scroll no lo ilustre: lo haga.

Son casi las dos de la mañana y estás en la cama, con el teléfono sobre la cara. Lo único que te mantiene despierto es seguir scrolleando. En esta escena el scroll no representa estar despierto: es lo que te mantiene despierto, igual que en la vida real.

## Cómo correrlo

```bash
npm install
npm run dev        # → http://localhost:5173
```

No usa dependencias además de Vite: es HTML, CSS y JavaScript. Se controla con la rueda del mouse, el trackpad, las flechas ↓ ↑ o deslizando el dedo. El botón **Activar sonido** enciende el segundo canal, porque el navegador solo permite iniciar el audio con un clic.

Para revisar estados sin jugar: `?ojos=0.2`, `?fin=caida`, `?fin=dormir`.

## Tarjeta de concepto

| | |
|---|---|
| **Verbo** | Desvelarse |
| **Gesto** | Scroll hacia abajo en un feed infinito |
| **Fuerza constante** | El sueño: cierra los párpados todo el tiempo y pesa más cada segundo |
| **Lo que compite** | La velocidad del scroll abre los ojos y mantiene encendida la pantalla |
| **¿Se gana?** | No. Si "ganas", pierdes horas de sueño. El único final tranquilo es dejar de jugar |

## Tres comportamientos

| Gesto | Qué pasa |
|---|---|
| **Scrolleas ↓** | El feed avanza dentro del teléfono, la luz de la pantalla tiñe el cuarto y los párpados se abren |
| **Paras** | Los párpados caen, todo se desenfoca y el brazo se cansa. Si te duermes con la pantalla encendida, el teléfono se te cae en la cara |
| **Inviertes ↑** | Regresas por lo que ya viste y bajas el brillo hasta apagar la pantalla. El teléfono baja y te duermes a propósito |

## Extensiones

1. **El tiempo como segunda variable.** Un segundo real equivale a un minuto de la noche: el reloj del teléfono empieza a la 1:47 y la batería se va gastando. El sueño crece con el tiempo (`SUENO_CRECE`), y el feed rinde menos cuantas más publicaciones has visto (`HABITUACION`). A los 5 segundos un scroll suave te despierta. A los 60, ni scrolleando rápido.
2. **Un segundo canal: luz y sonido.**
   - **Luz:** el color de la publicación que estás viendo ilumina el cuarto.
   - **Sonido:** se oye el ruido del cuarto, el tic-tac del reloj y un clic por cada publicación que pasa. Todo pasa por un filtro pasa-bajos que se cierra junto con los ojos, así que detrás de los párpados el cuarto suena apagado.
   - **Sacudida:** si casi te duermes y el scroll te regresa, la imagen tiembla, como la sacudida hípnica que da justo al quedarse dormido.

## Reglas de la clase que sigue

- **Uso 2 del scroll (nada desborda).** La página no se mueve: se escucha el gesto con `wheel`, normalizando primero `deltaMode`. En táctil se usa `pointermove` con `touch-action: none`, y en teclado `keydown` con flechas, espacio y Re Pág/Av Pág.
- **El evento solo guarda números.** Suma en `wheelData.frame`. Un solo `requestAnimationFrame` lo vacía, mide la velocidad contra `dt` y dibuja.
- **Solo transform y opacity.**
  - Los párpados, el teléfono y el feed se mueven con `transform`.
  - El desenfoque es una capa fija con `backdrop-filter` que solo cambia de opacidad.
  - La luz del cuarto son diez capas, una por color de publicación, y solo se anima su opacidad.
  - La hora y la batería se reescriben solo cuando cambian.

## Storyboard

1. **1:47 a.m.** El teléfono sobre la cara, el feed a la mitad y la luz rosa del neón en el techo. Los ojos están abiertos.
2. **2:10 a.m.** Paras. Los párpados bajan desde arriba y suben desde abajo, la imagen se desenfoca y el teléfono se inclina. Solo queda una rendija con colores borrosos.
3. **2:31 a.m.** Final: negro, la hora en grande y la frase "La alarma suena en 4 h 29 min."

## Pseudocódigo

```
evento wheel/touch/teclado → wheelData.frame += deltaY (normalizado por deltaMode)

cada frame:
  d = wheelData.frame; wheelData.frame = 0
  velocidad = suavizar(velocidad, d / dt)

  sueño       = SUENO_BASE + SUENO_CRECE · t
  habituación = 1 / (1 + vistos / HABITUACION)
  despierta   = max(0, velocidad)/1000 · DESPIERTA · habituación · √brillo

  si velocidad < 0: brillo baja, los ojos se cierran más rápido
  si velocidad > 0: brillo sube

  apertura += (despierta − sueño · (0.7 + 0.8·(1 − apertura))) · dt
  feedY    += d

  si brillo = 0            → final "dormir"
  si apertura = 0 y brillo → final "caída"

  dibujar: párpados (transform), desenfoque, posición del feed,
           color de la luz, reloj, filtro del sonido
```

## Lo que respondo en la defensa

- **¿Por qué este gesto encarna el verbo?** Porque desvelarse con el teléfono es, literalmente, scrollear. El gesto de la escena es el mismo que te desvela en la vida real.
- **¿Qué pasa si el usuario se detiene?** Se duerme. Si no apaga el teléfono, se le cae en la cara.
- **¿Se gana?** No, y eso sostiene el mensaje. Seguir scrolleando solo te quita horas de sueño. El final tranquilo es invertir el gesto: soltar el teléfono.
- **¿Quién no podría usarlo?** Quien no puede hacer un gesto continuo, como alguien con temblor o con poca movilidad en las manos, o quien navega con lector de pantalla. Las flechas del teclado ayudan, pero el ritmo sigue exigiendo velocidad. Una versión accesible podría usar una tecla mantenida.

## Bitácora de IA

Usé Claude (Claude Code) durante todo el proyecto.

- **Primer intento, descartado.** Le pasé el brief y propuso *Remar*: un bote en Three.js contra la corriente de un río. Lo descarté porque visualmente no me gustó y porque repetía la mecánica del globo de *03-A-Flote* y de Sortie en Mer.
- **Propuestas.** Le pasé la presentación y el repo de la clase y le pedí varias ideas. Propuso *Desvelarse*, *Avivar* (brasas), *Recordar* (una foto que se erosiona) y *Retractarse* (una frase tipográfica).
- **Lo que acepté:** el verbo *Desvelarse*. Me gustó que el gesto no se disfrace: scrollear es scrollear, dentro y fuera de la escena. Y me gustó que el único final bueno sea dejar de jugar: soltar el teléfono. También acepté la mecánica: el sueño como fuerza constante, el scroll que abre los ojos, el teléfono que se cae si paras y el teléfono que sueltas si inviertes. Y acepté el código, que sigue el patrón de clase con `wheelData.frame`, `map()`, `clamp()` y un solo `requestAnimationFrame`.
- **Lo que pedí cambiar:** le pasé las diapositivas de S10 para revisar que cumpliera las reglas. Encontró que el desenfoque y la luz animaban propiedades que no son transform ni opacity, y que el táctil no usaba `pointermove`. Lo corrigió.
- **Lo que no hice todavía:** no modifiqué el código a mano ni he probado el rendimiento con CPU 4× más lento.
