# Gestión de Placa CNC · energía y husillo a 48 V

> **Estado: en proceso.** El diseño está terminado (PCB rev 2.7, esquemático rev 2.2). Falta fabricarla y probarla en la CNC.

**En el portafolio:** https://nostec-dev.github.io/maker-projects/#placa-cnc

Placa de 4 capas (70 × 70 mm) para mi CNC Genmitsu 3020-PRO MAX V1, a la que le cambié la placa de fábrica por una MKS DLC32 con FluidNC. Permite seguir usando la fuente original de 48 V: genera 24 V para la DLC32 y enciende el husillo de 48 V con la señal PWM de la DLC32.

**Categorías:** Potencia · Control · **Fecha:** diciembre de 2026 · **Diseño:** EasyEDA Std

![Vista superior de la placa, rev 2.7](img/vista-superior.png)

## Qué hace

- **Entrada de 48 V protegida:** fusible ATO de 10 A, TVS SMCJ51A contra picos y P-MOSFET SQM100P10 contra polaridad inversa.
- **Fuente de 24 V para la DLC32:** buck síncrono con LM5116 y MOSFETs CSD19534Q5A de 100 V, con filtro LC de salida.
- **Control del husillo:** MOSFET IRFB4110 con driver TLP250H. La salida SPINDLE de la DLC32 enciende el LED del optoacoplador, y el diodo MBR20100CT protege contra los picos del motor.
- **Diagnóstico:** tres LEDs de estado y 12 puntos de prueba para el multímetro.

## Conexiones

| Bornera | Va a |
|---|---|
| `48V_IN` (+ / −) | Fuente original de 48 V |
| `24V_OUT` (+ / −) | Alimentación de la MKS DLC32 |
| `PWM_MKSDLC32` | Puerto SPINDLE de la DLC32: pin 1 → SPINDLE + (24 V), pin 2 → SPINDLE − |
| `OUT_SPINDLE` (+ / −) | Motor del husillo de 48 V |

R9 = 2,2 kΩ (1206, 0,5 W) es para la salida de 24 V de la DLC32. Si se usa una salida TTL de 0–5 V, R9 debe ser de 330 Ω.

## LEDs de estado

| LED | Encendido significa |
|---|---|
| 48V (LED1) | Hay 48 V después del fusible y de Q1 |
| 24V (LED2) | La salida de 24 V está bien |
| MOT (LED3) | El husillo está activo; el brillo sigue al PWM |

Si enciende 48V y no 24V, hay que revisar el buck.

## Valores de diseño (LM5116)

| Parámetro | Valor | Con qué se fija |
|---|---|---|
| Salida | ≈ 23,5 V | R1 = 22 kΩ, R2 = 1,2 kΩ |
| Frecuencia de conmutación | ≈ 212 kHz | R3 = 15 kΩ |
| Encendido / apagado por bajo voltaje | ≈ 37,5 V / 34,4 V | R4 = 100 kΩ, R5 = 3,3 kΩ |
| Arranque suave | ≈ 12 ms | C9 = 100 nF |
| Límite de corriente a 24 V | ≈ 3–4 A | RSENSE = 15 mΩ, rampa C10 = 680 pF / R7 |
| Inductores | 33 µH (L1) y 4,7 µH (L2, filtro) | — |

## Componentes principales

| Ref. | Componente | Función | LCSC |
|---|---|---|---|
| U3 | LM5116MHX | Controlador del buck 48 → 24 V | C13755 |
| Q2, Q4 | CSD19534Q5A | MOSFETs del buck (100 V) | C114200 |
| L1 | CKST1206-33uH | Inductor de potencia | C3002734 |
| L2 | CYH127-4.7µH | Filtro de salida | C7431091 |
| RSENSE | WSL2512R0150FEA | Sensado de corriente, 15 mΩ | C844695 |
| Q1 | SQM100P10-19L | Protección contra polaridad inversa | C3281588 |
| D1 | SMCJ51A | TVS de entrada | C438115 |
| U5 | TLP250H | Driver con optoacoplador para Q3 | C3002258 |
| Q3 | IRFB4110 | Interruptor del husillo | C2650 |
| D3 | MBR20100CT | Diodo de rueda libre del motor | C402267 |

Lista completa con códigos LCSC: [`hardware/BOM_LCSC_Gestion-de-Placa_rev2.7.csv`](hardware/BOM_LCSC_Gestion-de-Placa_rev2.7.csv). Las borneras grandes (`48V_IN`, `OUT_SPINDLE`) y el portafusible se compran aparte.

## Placa de 4 capas

| Capa | Uso |
|---|---|
| Superior | Componentes, pistas y relleno de GND |
| Interna 1 | Plano de GND |
| Interna 2 | Señales y camino de 48 V del husillo |
| Inferior | Rellenos de 48 V y GND para la corriente alta |

Revisión de la rev 2.7: 31 redes sin pistas abiertas, separación mínima de 0,22 mm, pistas de 0,3 a 0,5 mm y vías de 0,6 / 0,3 mm. Quedan zonas libres para los disipadores.

![Las 4 capas](img/capas.jpg)

![Esquemático rev 2.2](img/esquematico.png)

## Archivos

| Archivo | Contenido |
|---|---|
| [`hardware/PCB_Gestion-de-Placa-CNC_rev2.7_4capas.json`](hardware/PCB_Gestion-de-Placa-CNC_rev2.7_4capas.json) | PCB en formato EasyEDA Std |
| [`hardware/SCH_Gestion-de-Placa_rev2.2.json`](hardware/SCH_Gestion-de-Placa_rev2.2.json) | Esquemático en formato EasyEDA Std |
| [`hardware/BOM_LCSC_Gestion-de-Placa_rev2.7.csv`](hardware/BOM_LCSC_Gestion-de-Placa_rev2.7.csv) | Lista de materiales para JLCPCB / LCSC |
| [`img/`](img/) | Vistas de la placa y del esquemático |

Para abrirlos: EasyEDA Std → File → Open → EasyEDA Source. Después de abrir la PCB, reconstruye las zonas de cobre (Shift + B) y corre el DRC antes de generar los Gerber.

## Notas para fabricar y ensamblar

- JLCPCB: 4 capas, 1,6 mm, cobre de 1 oz y vías cubiertas (tented), que son las opciones por defecto.
- D3 necesita disipador: disipa cerca de 2 W con el husillo al 50 % de PWM.
- Para las borneras grandes usa un cautín de 60 W o más.

## Historial

| Revisión | Cambios |
|---|---|
| 2.7 | RSENSE de 22 a 15 mΩ para subir el límite de corriente a ≈ 3–4 A; vías más separadas de los pads SMD |
| 2.6 | Revisión funcional completa; textos de serigrafía a 0,8 mm |
| 2.5 | Red analógica del LM5116 reubicada junto a U3 |
| 1.8 – 2.4 | Ruteo en 4 capas, puntos de prueba, borneras, nombres de los LEDs, relleno de GND superior, piezas en stock en LCSC y BOM |

## Pendiente

- [ ] Fabricar y ensamblar en JLCPCB.
- [ ] Probar el arranque y los 24 V con carga.
- [ ] Probar el PWM del husillo desde FluidNC y medir la temperatura de Q3 y D3.

---

Hugo Andrés Llanos Benítez · Nostec · 2026
