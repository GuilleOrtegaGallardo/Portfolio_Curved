# Curved 3D Carousel — Proyectos de Guille

Demo de **curved 3D carousel** (galería curva en 3D) con los proyectos de
Guillermo Luis Ortega Gallardo, pensada para reutilizarla en su portfolio.

La tarjeta central queda de frente y las laterales giran en arco, se alejan
y bajan de opacidad. Se mueve arrastrando con el ratón, deslizando en móvil,
con las flechas, con los puntos o con el teclado.

## Proyectos incluidos

1. **TFG_GOG** — App de gestión de laboratorio, con creación de etiquetas
   con código de barras para las muestras.
2. **PMDM Android** — Aplicaciones Android de Programación Multimedia y
   Dispositivos Móviles (Android Studio).
3. **PSP Java** — Programación de Servicios y Procesos en Java: procesos,
   hilos y cliente-servidor.
4. **SGE** — Sistemas de Gestión Empresarial.
5. **Prácticas en ADA Sistemas** — Mejoras frontend y bases de datos en una
   plataforma web profesional.
6. **Energía solar** — Instalaciones solares térmicas y fotovoltaicas y
   auditoría energética.

## Cómo probarlo

Abre `index.html` en el navegador. No necesita servidor ni instalación:
es HTML, CSS y JavaScript sin dependencias.

Si lo abres desde Visual Studio Code, también vale con Live Server.

## Estructura

```text
Curved-3D-Carousel/
  index.html   Estructura y tarjetas de proyecto
  style.css    Estilos y el efecto 3D (perspective, rotateY, translateZ)
  script.js    Arrastre, inercia, snap, flechas, puntos, teclado y controles
  README.md    Este archivo
```

## La idea del efecto

Cada tarjeta recibe un desplazamiento (`--offset`) respecto a la central:

```css
.escena { perspective: 1200px; }

.tarjeta {
  transform:
    translateX(calc(var(--offset) * 72%))
    translateZ(calc(abs(var(--offset)) * -180px))
    rotateY(calc(var(--offset) * -28deg));
}
```

En la demo, los controles de **curvatura, profundidad y separación**
actualizan esos valores en directo y el snippet CSS mostrado se regenera
con tus ajustes, con botón para copiarlo.

## Controles de la demo

- Arrastrar / deslizar: mover el carrusel, con inercia y encaje al soltar.
- Flechas y puntos: ir a una tarjeta concreta.
- Teclado: flechas izquierda y derecha.
- Giro automático: se puede pausar con el interruptor.
- Sliders: curvatura, profundidad y separación en directo.

## Accesibilidad y móvil

- En móvil funciona con swipe y botones, sin depender del hover.
- Respeta el movimiento reducido del sistema para el giro automático.
- El contenido de cada proyecto se lee también en el detalle bajo el
  carrusel, no solo en la tarjeta girada.

## Cómo pedir este efecto a una IA

Nombre técnico: **curved 3D carousel**.

Fórmula útil:

> Mi web es mi portfolio de desarrollador web y multiplataforma en Badajoz.
> En la sección de proyectos, quien entra necesita comparar mis trabajos de
> un vistazo. Aplica un *curved 3D carousel* para enseñarlos en arco con la
> tarjeta central de frente, y comprueba que en móvil siga siendo fácil
> deslizar y leer cada proyecto.
