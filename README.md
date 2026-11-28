# UltraClean

Tema para [Spicetify](https://spicetify.app) que deja Spotify en lo mínimo: superficies planas, sin degradados ni sombras, todo en blanco y negro y un Inicio que se pliega.

![Inicio con todas las secciones plegadas: los accesos rápidos llenan la pantalla](capturas/inicio-plegado.png)

![Inicio con una sección abierta: los accesos vuelven a una fila y la sección se despliega debajo](capturas/inicio-seccion-abierta.png)

<sub>Las portadas y los nombres de las capturas son de ejemplo.</sub>

## Qué cambia

- **Una sola superficie.** Los paneles (biblioteca, vista principal y panel derecho) se separan con una línea fina, sin sombras. Las cabeceras de álbumes y listas ya no se tiñen con el color de la portada.
- **Monocromo.** Sin verde: el botón de reproducir, la barra de progreso y los enlaces van en el color del texto.
- **Accesos rápidos como tarjetas.** Los accesos de arriba de Inicio son tarjetas verticales (portada arriba, nombre debajo) en una sola fila.
- **Secciones plegables.** Cada sección de Inicio («Especialmente para ti», «Recientes», «Sumérgete de nuevo en tu música»…, también las recomendaciones patrocinadas) se queda en un botón con su título. Al pulsarlo se despliega debajo; al pulsarlo otra vez se pliega. Spotify recuerda cuáles dejaste abiertas.
- **Inicio sin huecos.** Con todas las secciones plegadas, las tarjetas de acceso rápido crecen hasta llenar la pantalla y se colocan solas en 1, 2 o 3 filas según el tamaño de la ventana.
- **Detalles.** Tarjetas sin fondo, barras de desplazamiento finas, y menús y buscador con borde fino.

## Paletas

| Paleta | Cómo es |
| --- | --- |
| `Oscuro` | Casi negro con texto gris claro. La de por defecto. |
| `Grafito` | Gris muy oscuro, algo más suave. |
| `Claro` | Fondo blanco. Spotify está hecho para modo oscuro, así que algún icono o texto puede quedar mal. |

## Requisitos

- Spotify de escritorio (Windows, macOS o Linux).
- [Spicetify](https://spicetify.app/docs/getting-started) instalado y aplicado al menos una vez (`spicetify backup apply`).
- Probado con Spotify 1.3.11 y Spicetify 2.46.7.

## Instalación

### Desde el Marketplace

Si tienes el [Marketplace de Spicetify](https://github.com/spicetify/marketplace), busca **UltraClean** en la pestaña **Temas** y pulsa **Instalar**. La paleta se elige desde el propio Marketplace.

### A mano

El tema tiene que quedar en una carpeta llamada `UltraClean` dentro de la carpeta de temas de Spicetify. Para ver dónde está esa carpeta:

```sh
spicetify path userdata
```

Los temas van en su subcarpeta `Themes`.

#### Windows (PowerShell)

```powershell
git clone https://github.com/AlejandroPD05/spicetify-ultraclean "$(spicetify path userdata)\Themes\UltraClean"
spicetify config current_theme UltraClean color_scheme Oscuro inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

#### macOS y Linux

```sh
git clone https://github.com/AlejandroPD05/spicetify-ultraclean "$(spicetify path userdata)/Themes/UltraClean"
spicetify config current_theme UltraClean color_scheme Oscuro inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

#### Sin git

1. Descarga el ZIP desde **Code → Download ZIP**.
2. Descomprímelo y renombra la carpeta a `UltraClean`.
3. Muévela a la carpeta `Themes` (la que da `spicetify path userdata`).
4. Ejecuta los dos comandos `spicetify config …` y `spicetify apply` de arriba.

> `inject_theme_js 1` hace falta para las secciones plegables y para que las tarjetas crezcan. Sin él, el tema funciona solo con los colores y los estilos.

## Cambiar de paleta

```sh
spicetify config color_scheme Grafito
spicetify apply
```

Cambia `Grafito` por `Oscuro` o `Claro`.

## Actualizar

```sh
git -C "$(spicetify path userdata)/Themes/UltraClean" pull
spicetify apply
```

En Windows, la ruta va con `\` en vez de `/`.

## Desinstalar

Para volver al aspecto normal de Spotify:

```sh
spicetify config current_theme marketplace
spicetify apply
```

O, para quitar Spicetify del todo, `spicetify restore`. Después puedes borrar la carpeta `Themes/UltraClean`.

## Si algo se ve mal

Spotify cambia a menudo los nombres de las clases de su HTML, así que tras una actualización alguna parte puede descolocarse. Prueba primero con `spicetify backup apply`. Si sigue igual, abre una incidencia con una captura y la versión de Spotify (Ajustes, al final de la página).

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `color.ini` | Las tres paletas. |
| `user.css` | Estilos: colores de Spotify, paneles, tarjetas e Inicio. |
| `theme.js` | Pliega las secciones de Inicio en botones y calcula el tamaño de las tarjetas. |
| `capturas/` | Las imágenes de este README. |
| `manifest.json` | La ficha del tema para el Marketplace. |

## Licencia

[MIT](LICENSE)
