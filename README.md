# Maker Projects · Nostec

Portafolio de **Hugo Andrés Llanos Benítez** bajo la marca **Nostec**: desarrollo de hardware, sistemas embebidos y automatización.

Página: https://nostec-dev.github.io/maker-projects/

- **Proyectos en proceso:**
  - [NST-FRC32](https://github.com/Nostec-Dev/NST-FRC32), tarjeta de control de una recicladora de botellas PET en filamento.
  - [Gestión de Placa CNC](03-gestion-placa-cnc/), placa de potencia de 4 capas para mi CNC: fuente de 48 a 24 V para la MKS DLC32 y control del husillo de 48 V. PCB, esquemático y BOM en EasyEDA.
- **Desarrollos a medida:** proyectos por encargo, cada uno documentado con su hardware, firmware e interfaz. No se nombra al cliente.

## Proyecto académico: GasShield 5LP

Shield de monitoreo de CO (sensor MQ-7) para PSoC 5LP, Universidad Surcolombiana, 2026. Carpeta [`02-gasshield-5lp/`](02-gasshield-5lp/) con fotos y PDFs de documentación y bitácora.

- **V1.0:** prototipo monocapa fabricado en fresadora CNC (FlatCAM + Mach3), probado.
- **V2.0 / V2.1:** rediseño a doble capa FR-4 para ensamblaje SMD en JLCPCB, cotizado (USD 29,98 → USD 15,65), no fabricado.

Equipo: [Ximena del Rocío Moreno](https://ximenamoreno24.github.io/portafolio-analogica/) · [David Santiago Mondragón](https://mondraaa.github.io/PORTAFOLIO/) · [Juan Sebastián Meneses](https://juansebastian09.github.io/JuanSMeneses/) · [Jhoan Sebastián Quiza](https://jhoan-1.github.io/portafolioSebastianQuiza/) · Hugo Andrés Llanos Benítez.

## Desarrollos a medida

| Código | Proyecto | Aplicación | Documentación |
|---|---|---|---|
| P01 | Digiflex | Fisioterapia de mano | [Ver documentación](https://nostec-dev.github.io/maker-projects/01-ejercitador-fuerza/documentacion/) · [carpeta](01-ejercitador-fuerza/) |

## Cómo está organizado

```
maker-projects/
├── index.html                  Página principal del portafolio
├── README.md                   Este archivo
├── img/                        Imágenes de la página principal
├── _plantilla/                 Guía para documentar un desarrollo nuevo
├── .nojekyll                   Hace que GitHub Pages publique los archivos tal cual
├── 03-gestion-placa-cnc/       Proyecto en proceso: hardware/ (EasyEDA y BOM), img/ y README
└── 01-ejercitador-fuerza/      Un proyecto = una carpeta
    ├── index.html              Aplicación del proyecto (si tiene)
    ├── documentacion/          Página de documentación técnica
    ├── README.md               Resumen, conexiones y uso
    ├── firmware/               Códigos para Arduino IDE (cada uno en su carpeta)
    └── img/                    Fotos y capturas
```

## Proyecto nuevo

Sigue la guía de [`_plantilla/README.md`](_plantilla/README.md).
