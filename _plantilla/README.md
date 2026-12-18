# Plantilla de proyecto

Cada proyecto del portafolio tiene **una carpeta con su propia página** (`<carpeta>/index.html`) y **una entrada en la lista del inicio** (`index.html` de la raíz). Esta carpeta es el punto de partida: [`index.html`](index.html) trae todas las secciones y componentes ya armados, con la palabra `CAMBIA` donde va tu texto.

Esta carpeta **no se publica en la página**: GitHub Pages no publica lo que empieza con guion bajo (`_`). Está en el repositorio solo para copiarla, así que puedes dejarla tal cual.

Ejemplos terminados: [NST-CPB48](../nst-cpb48/index.html), [NST-FRC32](../nst-frc32/index.html), [Digiflex](../01-ejercitador-fuerza/documentacion/index.html) y [GasShield 5LP](../02-gasshield-5lp/index.html).

## Agregar un proyecto en 5 pasos

1. **Copia la carpeta `_plantilla/`** y renómbrala con un nombre corto, en minúsculas y con guiones: el código para los proyectos propios (`nst-xxx`) o un nombre descriptivo para los demás (`aforo-parqueaderos`). No empieces el nombre con `_`, porque esas carpetas no se publican. La página queda en `https://nostec-dev.github.io/maker-projects/<carpeta>/`.
2. **Cambia las imágenes** de `<carpeta>/img/` por las tuyas, con los mismos nombres (tabla de abajo). Borra `foto.jpg` cuando ya no la uses.
3. **Edita `<carpeta>/index.html`:** busca cada `CAMBIA` y reemplázalo. Elimina las secciones que no uses y ajusta el índice (`Contenido`) para que los números sigan en orden.
4. **Agrega la entrada en el inicio:** en el `index.html` de la raíz, copia un bloque `<li class="entry">` dentro de la sección que corresponde y ponlo arriba del más antiguo.
5. **Sube los cambios** a `main`. GitHub Pages publica en uno o dos minutos.

### Las tres secciones del inicio

| Sección | Ancla | Para |
|---|---|---|
| Proyectos propios | `#propios` | Hardware Nostec: tus productos y diseños |
| Desarrollos por encargo | `#encargos` | Trabajos para un cliente. No se nombra al cliente |
| Proyectos universitarios | `#universidad` | Trabajos de curso en equipo. Siempre con el bloque **Mi parte** |

La misma ancla va en el enlace de la barra superior de la página del proyecto (`<span class="crumb">`).

### Bloque para la lista del inicio

```html
<li class="entry">
  <a class="thumb" href="carpeta/" tabindex="-1" aria-hidden="true"><img src="carpeta/img/miniatura.jpg" alt="" width="800" height="500" loading="lazy"></a>
  <div class="entry-body">
    <div class="entry-top"><span class="status" data-s="proceso">En desarrollo</span><span>ene 2027</span><span>4 min de lectura</span></div>
    <h3><a href="carpeta/">Nombre<small>Qué es, en pocas palabras</small></a></h3>
    <p>Una o dos frases: qué hace y con qué. Que se entienda sin abrir la página.</p>
    <ul class="tags"><li>ESP32</li><li>EasyEDA</li><li>Control PID</li></ul>
  </div>
</li>
```

- **Estado** (`data-s`): `hecho` en verde (terminado, fabricado y probado), `proceso` en azul (en desarrollo o fabricándose) y `diseno` en dorado (diseño terminado o cotizado, por fabricar).
- **Tiempo de lectura:** un minuto por cada 200 palabras de la página, más o menos.
- **Etiquetas:** de 3 a 5, con las tecnologías principales.

## Qué documentos preparar

### Fotos

| Foto | Qué muestra |
|---|---|
| Portada | El equipo completo y funcionando, horizontal |
| Placa | Las dos caras, y sin componentes y ensamblada si puedes |
| Detalles | Lo importante: la zona de potencia, los conectores, una soldadura difícil |
| En uso | La pantalla encendida, el motor girando, el equipo instalado en su lugar |
| Mediciones | El multímetro o el osciloscopio con la lectura y el punto de prueba a la vista |

Para que se vean bien:

- **Fondo neutro y despejado.** El tapete de trabajo sirve; quita cables y herramientas que no sean parte de la foto.
- **Luz suave.** Luz de día indirecta, o dos lámparas a los lados. Evita el flash, que brilla sobre la máscara y el estaño.
- **Cámara paralela a la placa**, a la altura del equipo. Acércate en lugar de usar zoom digital.
- **Limpia el flux** antes de fotografiar la placa ensamblada.
- **Toma una foto de cada etapa** mientras trabajas: fresado, soldadura, primera prueba. Después no se pueden repetir.

### Imágenes del diseño

- **Esquemático:** expórtalo en PDF para el repositorio y en PNG con fondo blanco para la página (en EasyEDA: Archivo → Exportar).
- **Render 3D** de la PCB, con fondo oscuro o transparente. Sirve de portada mientras no tengas fotos de la placa fabricada.
- **Capas:** en el editor de PCB deja visible una capa a la vez y exporta la imagen, para mostrar el ruteo.
- **Antes y después:** cuando corrijas algo importante, guarda una captura de la misma zona en la versión vieja y en la nueva. Es lo que más explica cómo mejoró el diseño.

### Mediciones

- Una tabla con lo que se esperaba y lo que se midió: **Criterio · Especificación · Medido**.
- Anota con qué mediste (multímetro, osciloscopio) y en qué condiciones (voltaje de entrada, carga, temperatura).
- Si tomas datos en el tiempo (temperatura, voltaje), guárdalos en un CSV y haz una gráfica.

### Video

Un video de 10 a 30 segundos que muestre el equipo funcionando. Súbelo a YouTube como **no listado** y enlázalo desde la página; no subas videos al repositorio porque pesan mucho.

### Texto de cada sección

| Sección | Qué va | Largo |
|---|---|---|
| El problema | Qué se necesitaba y por qué no servía lo que había | 1 o 2 párrafos |
| Cómo funciona | Diagrama de bloques y conexiones | Diagrama y una tabla |
| Diseño | Decisiones y por qué; qué descartaste | 3 a 6 puntos |
| Pruebas y resultados | Cifras clave y la tabla de mediciones | 3 a 6 cifras y una tabla |
| Problemas resueltos | Qué falló, la causa y cómo se arregló | 2 a 5 puntos |
| Estado | Qué está hecho y qué falta | Lista |
| Archivos | Repositorio, esquemático, archivos de fabricación, firmware | Tarjetas |

- Frases cortas y números con su unidad: "≈ 3–4 A", no "bastante corriente".
- En los trabajos en equipo, di qué hiciste tú. No pongas nombres ni enlaces de otras personas.
- No publiques datos personales: nombres de clientes o pacientes, cédulas, correos.
- Los proyectos propios llevan su repositorio aparte, creado desde [NST-Template](https://github.com/Nostec-Dev/NST-Template), con `hardware/`, `firmware/`, `mechanical/` y `docs/`. La página del portafolio resume y enlaza; el detalle completo va en el repositorio.

## Tamaño de las imágenes

| Archivo | Tamaño | Para |
|---|---|---|
| `img/miniatura.jpg` | 800 × 500 (16:10) | La lista del inicio |
| `img/portada.jpg` | 1200 × 900 (4:3) | El encabezado de la página |
| `img/compartir.jpg` | 1200 × 630 | La vista previa al compartir el enlace en LinkedIn o WhatsApp |
| Fotos y capturas | Máximo 1600 px del lado largo | Las secciones |

Guarda las fotos en JPG (calidad 75–80) y los esquemáticos y renders en PNG. Cada archivo debería pesar menos de 300 KB: puedes recortarlas y comprimirlas en [Squoosh](https://squoosh.app), en el navegador.

## Antes de publicar

- [ ] No queda ningún `CAMBIA` en la página.
- [ ] Todas las imágenes cargan y ninguna pesa más de 300 KB.
- [ ] Los enlaces abren: repositorio, PDF, archivos.
- [ ] Se ve bien en el celular.
- [ ] El proyecto aparece en el inicio con su miniatura, estado y fecha.
