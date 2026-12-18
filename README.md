# Maker Projects · Nostec

Portafolio de **Hugo Andrés Llanos Benítez** bajo la marca **Nostec**: desarrollo de hardware, sistemas embebidos y automatización.

Página: https://nostec-dev.github.io/maker-projects/

## Proyectos

| Sección | Proyecto | Qué es | Página | Diseño |
|---|---|---|---|---|
| Propios | NST-CPB48 | Placa de potencia de 48 V para CNC | [Ver](https://nostec-dev.github.io/maker-projects/nst-cpb48/) | [Repositorio](https://github.com/Nostec-Dev/NST-CPB48) |
| Propios | NST-FRC32 | Placa de control para una recicladora de PET | [Ver](https://nostec-dev.github.io/maker-projects/nst-frc32/) | [Repositorio](https://github.com/Nostec-Dev/NST-FRC32) |
| Por encargo | Digiflex | Ejercitador de agarre con Bluetooth | [Ver](https://nostec-dev.github.io/maker-projects/01-ejercitador-fuerza/documentacion/) | [Carpeta](01-ejercitador-fuerza/) |
| Universidad | GasShield 5LP | Monitor de monóxido de carbono para PSoC 5LP | [Ver](https://nostec-dev.github.io/maker-projects/02-gasshield-5lp/) | [Carpeta](02-gasshield-5lp/) |

- **Proyectos propios:** cada uno tiene su repositorio con el hardware, el firmware y la documentación completa. La página del portafolio resume el proyecto y enlaza al repositorio.
- **Desarrollos por encargo:** equipos hechos para un cliente. No se nombra al cliente.
- **Proyectos universitarios:** trabajos de curso en equipo; cada página dice qué parte hice yo.

## Cómo está organizado

```
maker-projects/
├── index.html                  Inicio: lista de proyectos, sobre mí y contacto
├── assets/
│   ├── nostec.css              Estilos de todas las páginas (colores, letras, componentes)
│   └── nostec.js               Índice de cada página, correo de contacto y enlaces viejos
├── img/                        Ícono y la imagen para compartir el inicio
├── nst-cpb48/                  Un proyecto = una carpeta
│   ├── index.html              Página del proyecto
│   └── img/                    miniatura.jpg, compartir.jpg y las imágenes de la página
├── nst-frc32/
├── 01-ejercitador-fuerza/      Digiflex
│   ├── index.html              Panel en vivo (aplicación web por Bluetooth)
│   ├── documentacion/          Página del proyecto
│   ├── firmware/               Programas para Arduino IDE
│   └── img/
├── 02-gasshield-5lp/
├── _plantilla/                 Plantilla y guía para agregar un proyecto (no se publica)
└── _config.yml                 Configuración de GitHub Pages: qué no se publica
```

Las carpetas `01-` y `02-` conservan su nombre para no romper las direcciones que ya están en uso, como el panel en vivo de Digiflex.

## Proyecto nuevo

La plantilla está en el repositorio pero no en la página, porque GitHub Pages no publica lo que empieza con `_`. Sigue la guía de [`_plantilla/README.md`](_plantilla/README.md): copiar la plantilla, cambiar las imágenes y el texto, y agregar la entrada en el inicio. La guía también explica qué fotos, imágenes del diseño y mediciones preparar.
