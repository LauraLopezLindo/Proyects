# ATRAPA EL TURRÓN

Minijuego navideño para el móvil y el ordenador. Mueves un recogedor para atrapar los dulces que caen y esquivas lo que te quita vidas. Cada jugador tiene su propio tema, con decorado, dulces y mensajes distintos. Funciona sin internet una vez instalado.

Es un regalo de Navidad hecho en casa, así que el humor y los temas son personales y están pensados para cambiarse.

> **Aviso sobre el uso de IA.** Este proyecto se ha creado con ayuda de Claude, un asistente de inteligencia artificial de Anthropic. La IA escribió gran parte del código, los dibujos del juego y los textos, y yo decidí la idea, los temas y los cambios, y lo probé. No lo he revisado como lo haría un equipo profesional, así que puede tener fallos. Si encuentras alguno, abre una *issue*.

---

## Tabla de Contenidos
[Qué hay en este repositorio](#qué-hay-en-este-repositorio)\
[Cómo se juega](#cómo-se-juega)\
[Controles](#controles)\
[Qué cae](#qué-cae)\
[Dificultad y rangos](#dificultad-y-rangos)\
[Temas](#temas)\
[Instalación](#instalación)\
[Jugar sin instalar](#jugar-sin-instalar)\
[Instalar en el móvil](#instalar-en-el-móvil)\
[Jugar en local](#jugar-en-local)\
[Privacidad](#privacidad)\
[Créditos](#créditos)

---

## Qué hay en este repositorio

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | El juego completo: estructura, estilos y lógica en un solo archivo. Aquí se editan los temas y los textos. |
| `sw.js` | *Service worker*. Guarda el juego en el móvil para poder usarlo sin conexión. |
| `manifest.webmanifest` | Nombre, colores e iconos para instalarlo como una app. |
| `fonts/` | Las letras del juego (Fredoka y Lilita One), incluidas para que se vean igual sin internet. |
| `icons/` | Iconos de la app. |

No hay servidor, base de datos ni dependencias que instalar. Todo se ejecuta en el navegador de quien juega.

---

## Cómo se juega

1. Elige quién juega en la pantalla de inicio y pulsa **¡A jugar!**
2. Mueve el recogedor a izquierda y derecha para atrapar lo que cae.
3. Tienes **3 vidas**. La partida termina cuando se acaban.

### Controles

| Dispositivo | Cómo se mueve |
| --- | --- |
| Móvil o tableta | Arrastra el dedo por la pantalla |
| Ordenador | Ratón, flechas `←` `→` o teclas `A` `D` |

### Qué cae

Cada tema tiene sus propios dibujos, pero las reglas son las mismas.

| Casilla | Efecto | Invitado | Mamá | Papá | Bro |
| --- | --- | --- | --- | --- | --- |
| Común | +1 punto | Turrón | Hueso | Balón | Huevo |
| Media | +2 puntos | Polvorón | Pelota | Bota | Medalla |
| Rara | +10 puntos | Décimo de lotería | Hueso dorado | Copa | Cinturón |
| Mala | −1 vida | Col de Bruselas | Gato | Tarjeta roja | Guante rival |
| Cuñado | −1 vida, y suelta una frase | en todos los temas | | | |

### Dificultad y rangos

- Cuantos más puntos tienes, más rápido cae todo y más cosas malas aparecen.
- Al terminar recibes un rango según tu puntuación, distinto en cada tema: de 0 a 9, de 10 a 24, de 25 a 49, de 50 a 79 y 80 o más.
- Tu **mejor marca** se guarda en tu propio móvil o navegador, por separado para cada jugador. No se envía a ningún sitio.
- El botón **Sonido** del inicio activa o apaga los efectos.

---

## Temas

| Tema | Ambientación | Recogedor |
| --- | --- | --- |
| Invitado | Noche de Navidad con nieve | Plato sobre un mantel rojo |
| Mamá | Atardecer en el parque, con una perrita labrador | Cuenco |
| Papá | Estadio de fútbol de noche | Portería |
| Bro | Ring de boxeo | Guante |

Para abrir el juego ya con un tema, añade al final del enlace `#mama`, `#papa`, `#bro` o `#invitado`.

---

## Instalación

El juego es una web instalable (PWA), así que **funciona igual en iPhone y en Android**. Hace falta internet solo la primera vez.

### Jugar sin instalar

Abre el enlace en cualquier navegador: `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`

### Instalar en el móvil

**iPhone (Safari)**
1. Abre el enlace en Safari.
2. Toca el botón de compartir.
3. Elige **Añadir a pantalla de inicio**.

**Android (Chrome)**
1. Abre el enlace en Chrome.
2. Abre el menú de los tres puntos.
3. Elige **Instalar app** o **Añadir a pantalla de inicio**.

Después, abre el juego una vez desde el icono con conexión. A partir de ahí funciona sin internet, también en modo avión.

### Jugar en local

No hace falta instalar nada. Descarga el repositorio y abre `index.html` en el navegador. Para probar el modo sin conexión, el *service worker* necesita servirse por `http`, por ejemplo con:

```bash
python3 -m http.server 8000
```

y abrir `http://localhost:8000`.

---

## Privacidad

El juego no usa cuentas, no recoge datos ni usa analíticas. Lo único que guarda es tu mejor marca y el último jugador elegido, en el almacenamiento local de tu navegador.

---

## Créditos

- Código, dibujos y textos: creados con ayuda de [Claude](https://claude.ai) (Anthropic), a partir de mis indicaciones.
- Letras [Fredoka](https://fonts.google.com/specimen/Fredoka) y [Lilita One](https://fonts.google.com/specimen/Lilita+One), con licencia [SIL Open Font License 1.1](https://openfontlicense.org). Sus avisos de copyright y licencias completas están en la carpeta [`fonts/`](fonts/LEEME-FUENTES.txt).
- Los temas de fútbol y boxeo usan solo colores y formas genéricos, sin escudos, logos ni marcas de ningún club o competición.
