
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
/* =========================================================
  1. DATOS DE LAS SOLUCIONES
=========================================================
  Contiene la información que se mostrará en cada página. */
const solutions = {
  lagrange: {
    name: "Lagrange",
    subtitle: "La configuración triangular",
    description:
      "Tres cuerpos mantienen una configuración triangular equilátera mientras orbitan alrededor de su centro de masas. Es una de las soluciones periódicas clásicas del problema de los tres cuerpos.",
    type: "Solución periódica",
    difficulty: "Clásica",
    color: "#8B9CFF",
    geometry: "Triangular",
    fact: "Las distancias entre cada pareja de cuerpos permanecen iguales durante el movimiento ideal.",
  },

  "figure-eight": {
    name: "Figure Eight",
    subtitle: "La órbita en forma de ocho",
    description:
      "Tres cuerpos de igual masa siguen una trayectoria compartida con forma de ocho. Cada cuerpo recorre la misma curva, desplazado en el tiempo respecto a los otros dos.",
    type: "Solución periódica",
    difficulty: "Avanzada",
    color: "#66D9C2",
    geometry: "Figura de ocho",
    fact: "Los tres cuerpos recorren una misma trayectoria con un desfase temporal entre ellos.",
  },

  "butterfly-i": {
    name: "Butterfly I",
    subtitle: "La órbita de mariposa",
    description:
      "Una solución periódica con una trayectoria compleja y simétrica que recuerda a las alas de una mariposa. Es un ejemplo de la variedad de movimientos que permite el problema de los tres cuerpos.",
    type: "Solución periódica",
    difficulty: "Avanzada",
    color: "#F2A6C2",
    geometry: "Mariposa",
    fact: "Su trayectoria presenta lóbulos curvos que recuerdan a las alas de una mariposa.",
  },

  goggles: {
    name: "Goggles",
    subtitle: "La órbita de las gafas",
    description:
      "Esta solución periódica presenta dos regiones diferenciadas en su trayectoria. Su forma recuerda a unas gafas y muestra cómo tres cuerpos pueden seguir recorridos muy diferentes de las órbitas circulares habituales.",
    type: "Solución periódica",
    difficulty: "Avanzada",
    color: "#F0BD76",
    geometry: "Dos lóbulos",
    fact: "Su geometría tiene dos regiones orbitales visualmente diferenciadas.",
  },

  "moth-i": {
    name: "Moth I",
    subtitle: "La órbita de polilla",
    description:
      "Una trayectoria periódica con curvas amplias y una geometría que recuerda a una polilla. Forma parte de las soluciones especiales descubiertas al estudiar las órbitas del problema de los tres cuerpos.",
    type: "Solución periódica",
    difficulty: "Avanzada",
    color: "#B9A1FF",
    geometry: "Polilla",
    fact: "Su forma recuerda a las alas extendidas de una polilla.",
  },

  "yin-yang-i": {
    name: "Yin-Yang I",
    subtitle: "Una danza gravitacional",
    description:
      "Una solución periódica con una trayectoria entrelazada y una geometría visualmente equilibrada. Los tres cuerpos interactúan continuamente y repiten su configuración después de completar un período.",
    type: "Solución periódica",
    difficulty: "Avanzada",
    color: "#8BD5F5",
    geometry: "Entrelazada",
    fact: "Su nombre hace referencia a la forma entrelazada y equilibrada de su trayectoria.",
  },
};
/* =========================================================
  2. TIPOS DE TYPESCRIPT
=========================================================
Definimos los tipos para que TypeScript pueda comprobar
correctamente los identificadores y las posiciones. */
// Obtiene automáticamente los identificadores válidos.
type SolutionSlug = keyof typeof solutions;

// Representa la posición de un cuerpo en el SVG.
type Point = {
  x: number;
  y: number;
};
/* =========================================================
  3. CÁLCULO DE POSICIONES ORBITALES
=========================================================
  Calcula las coordenadas de cada cuerpo según la solución.
  Son trayectorias ilustrativas, no una integración física.
*/
function getPosition(
  slug: SolutionSlug,
  index: number,
  time: number
): Point {
  // Cada cuerpo tiene un desfase de 120 grados.
  const phase = time + (index * Math.PI * 2) / 3;

  // Solución triangular de Lagrange.
  if (slug === "lagrange") {
    return {
      x: 200 + 115 * Math.cos(phase),
      y: 160 + 115 * Math.sin(phase),
    };
  }
  // Órbita en forma de ocho.
  if (slug === "figure-eight") {
    return {
      x: 200 + 130 * Math.sin(phase),
      y: 160 + 85 * Math.sin(phase) * Math.cos(phase),
    };
  }
  // Órbita de mariposa.
  if (slug === "butterfly-i") {
    return {
      x: 200 + 115 * Math.sin(phase) + 35 * Math.sin(3 * phase),
      y: 160 + 75 * Math.sin(2 * phase),
    };
  }
  // Órbita de gafas.
  if (slug === "goggles") {
    return {
      x: 200 + 105 * Math.sin(phase) + 28 * Math.sin(3 * phase),
      y: 160 + 65 * Math.sin(2 * phase),
    };
  }
  // Órbita de polilla.
  if (slug === "moth-i") {
    return {
      x: 200 + 105 * Math.sin(phase) + 40 * Math.sin(2 * phase),
      y: 160 + 85 * Math.sin(2 * phase) - 20 * Math.cos(3 * phase),
    };
  }
  // Órbita Yin-Yang.
  return {
    x: 200 + 115 * Math.sin(phase) * Math.cos(phase),
    y: 160 + 95 * Math.sin(phase),
  };
}
/* =========================================================
  4. GENERACIÓN DE LA TRAYECTORIA SVG
=========================================================
  Construye una línea continua a partir de múltiples puntos. */
function getOrbitPath(slug: SolutionSlug): string {
  const points = Array.from({ length: 240 }, (_, index) => {
    const time = (index / 240) * Math.PI * 2;

    return getPosition(slug, 0, time);
  });

  return points
    .map((point, index) => {
      const command = index === 0 ? "M" : "L";
      return `${command} ${point.x} ${point.y}`;
    })
    .join(" ");
}
/* =========================================================
  5. COMPONENTE PRINCIPAL
========================================================= */
export default function SolutionDetailClient({
  slug,
}: {
  slug: string;
}) {
/* ---------------------------------------------------------
  5.1. ESTADOS DEL SIMULADOR
--------------------------------------------------------- */
  // Indica si la animación está reproduciéndose.

  const [timer, setTimer] = useState({
  time: 0,
  playing: true,
  slug,
});

  const { time, playing } = timer;

  const [speed, setSpeed] = useState(1);
  /* ---------------------------------------------------------
     5.2. REFERENCIAS DE ANIMACIÓN
     ---------------------------------------------------------
     Permiten controlar requestAnimationFrame sin provocar
     renderizados innecesarios.
  */
  const animationRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);
/* ---------------------------------------------------------
  5.3. VALIDACIÓN DE LA SOLUCIÓN
--------------------------------------------------------- */
  const isValidSlug = Object.prototype.hasOwnProperty.call(
    solutions,
    slug
  );
  // Solo accedemos a la solución cuando el identificador es válido.
  const solution = isValidSlug
    ? solutions[slug as SolutionSlug]
    : null;
/* =========================================================
  6. MOTOR DE ANIMACIÓN
=========================================================
Actualiza el tiempo y calcula el movimiento de los cuerpos. */
  useEffect(() => {
    if (!playing) {
      previousTimeRef.current = null;
      return;
    }
    const animate = (timestamp: number) => {
      if (previousTimeRef.current !== null) {
        const delta = timestamp - previousTimeRef.current;
        setTimer((current) => ({
        ...current,
        time: current.time + delta * 0.0007 * speed,
      }));
      }
      previousTimeRef.current = timestamp;
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    // Limpieza para evitar animaciones duplicadas.
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      previousTimeRef.current = null;
    };
  }, [playing, speed]);
/* =========================================================
  7. REINICIO AL CAMBIAR DE SOLUCIÓN
========================================================= */

if (timer.slug !== slug) {
  setTimer({
    time: 0,
    playing: true,
    slug,
  });
}
/* =========================================================
  8. FUNCIONES DE CONTROL
========================================================= */
  // Reinicia el tiempo y deja la simulación pausada.
const reset = () => {
  setTimer((current) => ({
    ...current,
    time: 0,
    playing: false,
  }));
};
/* =========================================================
  9. PÁGINA DE ERROR
=========================================================
Se muestra cuando el usuario accede a una solución que no existe. */
  if (!solution) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#070B16] px-6 text-center text-white">
        <p className="text-sm uppercase tracking-widest text-indigo-300">
          GRAVITAS
        </p>
        <h1 className="mt-5 text-4xl font-semibold">
          Solución no encontrada
        </h1>
        <p className="mt-4 text-gray-400">
          No existe una solución con el identificador &quot;{slug}&quot;.
        </p>
        <Link
          href="/solutions"
          className="mt-8 rounded-xl bg-indigo-500 px-6 py-3 font-medium transition hover:bg-indigo-400"
        >
          Volver a la galería
        </Link>
      </main>
    );
  }
/* =========================================================
  10. CÁLCULOS PARA LA REPRESENTACIÓN VISUAL
========================================================= */
  // Posición actual de los tres cuerpos.
  const bodies: Point[] = [0, 1, 2].map((index) =>
    getPosition(slug as SolutionSlug, index, time)
  );
  // Trayectoria completa que se dibuja en el SVG.
  const orbitPath = getOrbitPath(slug as SolutionSlug);
  // Color individual de cada cuerpo.
  const bodyColors = [
    solution.color,
    "#66D9C2",
    "#F2A6C2",
  ];
/* =========================================================
  11. INTERFAZ PRINCIPAL
========================================================= */
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070B16] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute right-0 top-[500px] h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>
{/* =====================================================
  11.2. HEADER
===================================================== */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070B16]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-blue-400/30 bg-blue-500/10">
              <Image
                src="/gravitas.jpeg"
                alt="Logo Gravitas"
                width={50}
                height={50}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-xl font-bold tracking-wide">
              GRAVI<span className="text-blue-400">TAS</span>
            </span>
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/"className="text-slate-400 transition hover:text-white">Inicio</Link>
            <Link href="/learn"  className="text-slate-400 transition hover:text-white">Aprende</Link>
            <Link href="/solutions"className="font-semibold text-blue-400 transition hover:text-blue-300">Explora</Link>
          </div>
        </nav>
      </header>
{/* =====================================================
  11.3. CONTENIDO PRINCIPAL
===================================================== */}
      <div className="relative mx-auto max-w-8xl px-6 py-20 lg:py-6">
        <Link
          href="/solutions"
          className="group mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-300 transition-all duration-200 hover:border-blue-400/50 hover:bg-blue-400/20 hover:text-white" >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">
            ←
          </span>
          Volver a todas las órbitas
        </Link>
{/* ===================================================
  11.4. CABECERA DE LA SOLUCIÓN
=================================================== */}
<section className="mx-auto mb-12 mt-0 max-w-4xl px-4">
  <header className="flex flex-col items-center text-center">
    <div className="mb-3 flex items-center justify-center gap-4">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-blue-400/50" />
      <h2 className="flex items-center gap-2.5 text-5xl font-semibold uppercase tracking-[0.28em] text-slate-200">
        <span>{solution.name}</span>
      </h2>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-blue-400/50" />
    </div>
    <p className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-center font-mono text-base font-bold text-transparent">
      {solution.subtitle}
    </p>
    <div className="mt-6 flex justify-center">
      <div className="inline-flex flex-wrap items-center justify-center rounded-full border p-1 backdrop-blur-sm"
        style={{
          borderColor: `${solution.color}40`,
          backgroundColor: `${solution.color}0d`,
        }} >
        <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
          style={{
            color: solution.color,
            backgroundColor: `${solution.color}22`,
          }} >
          <span className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: solution.color,
              boxShadow: `0 0 8px ${solution.color}`,
            }} />
          {solution.type}
        </span>
        <span className="mx-1 h-4 w-px"
          style={{ backgroundColor: `${solution.color}45` }}
          aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium tracking-wide"
          style={{ color: solution.color }} >
          <span className="opacity-75">Dificultad:</span>
          <span className="font-semibold brightness-125">{solution.difficulty}</span>
        </span>
      </div>
    </div>
  </header>

  <div className="mt-7 border-t border-white/10 pt-5">
    <p className="mx-auto max-w-3xl text-center text-base leading-7 text-slate-400">
      {solution.description}
    </p>
  </div>
</section>

{/* ===================================================
  11.5. SIMULADOR Y PANEL LATERAL
=================================================== */}
        <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* PANEL DEL SIMULADOR */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101522]">
            {/* Cabecera del simulador */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
              <div>
                <h2 className="font-semibold">
                  Simulación orbital
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Representación de tres cuerpos
                </p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs ${
                  playing
                    ? "bg-emerald-400/10 text-emerald-300"
                    : "bg-white/5 text-slate-400"
                }`}
              >
                {playing ? "En movimiento" : "En pausa"}
              </span>
            </div>
            {/* Área de visualización */}
            <div className="flex min-h-[380px] items-center justify-center bg-[#0B1020] p-4">
              <svg
                viewBox="0 0 400 320"
                className="w-full max-w-[650px]"
                role="img"
                aria-label={`Representación ilustrativa de la órbita ${solution.name} con tres cuerpos`}
              >
                <defs>
                  <pattern
                    id="stars"
                    width="25"
                    height="25"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle
                      cx="2"
                      cy="2"
                      r="1"
                      fill="#ffffff"
                      opacity="0.15"
                    />
                  </pattern>
                </defs>
                {/* Fondo de estrellas */}
                <rect
                  width="400"
                  height="320"
                  fill="url(#stars)"
                />
                {/* Trayectoria orbital */}
                <path
                  d={orbitPath}
                  fill="none"
                  stroke={solution.color}
                  strokeWidth="1.5"
                  strokeDasharray="5 6"
                  opacity="0.35"
                />
                {/* Centro de masas aproximado */}
                <circle
                  cx="200"
                  cy="160"
                  r="3"
                  fill="white"
                  opacity="0.45"
                />
                {/* Triángulo de la solución de Lagrange */}
                {slug === "lagrange" && (
                  <polygon
                    points={bodies
                      .map((body) => `${body.x},${body.y}`)
                      .join(" ")}
                    fill={solution.color}
                    fillOpacity="0.06"
                    stroke={solution.color}
                    strokeWidth="1.5"
                    strokeOpacity="0.5"
                  />
                )}
                {/* Representación de los tres cuerpos */}
                {bodies.map((body, index) => (
                  <g key={index}>
                    {/* Halo luminoso */}
                    <circle
                      cx={body.x}
                      cy={body.y}
                      r="19"
                      fill={bodyColors[index]}
                      opacity="0.13"
                    />
                    {/* Cuerpo principal */}
                    <circle
                      cx={body.x}
                      cy={body.y}
                      r="8"
                      fill={bodyColors[index]}
                    />
                    {/* Reflejo */}
                    <circle
                      cx={body.x - 2}
                      cy={body.y - 2}
                      r="2"
                      fill="white"
                      opacity="0.7"
                    />
                  </g>
                ))}
              </svg>
            </div>
{/* =================================================
  11.6. CONTROLES DEL SIMULADOR
================================================= */}
            <div className="border-t border-white/10 p-6">
              {/* Botones y tiempo */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setTimer((current) => ({
                      ...current,
                      playing: !current.playing,
                    }))
                  }
                  className="rounded-xl bg-indigo-500 px-5 py-3 text-sm font-medium transition hover:bg-indigo-400"
                  aria-label={
                    playing
                      ? "Pausar simulación"
                      : "Reproducir simulación"
                  }
                >
                  {playing ? "Ⅱ Pausar" : "▶ Reproducir"}
                </button>

                <button type="button" onClick={reset}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 transition hover:bg-white/5"
                >
                  ↺ Reiniciar
                </button>

                <div className="ml-auto text-sm text-slate-400">
                  Tiempo: {time.toFixed(2)}
                </div>
              </div>

              {/* Control de velocidad */}
              <div className="mt-7">
                <div className="mb-3 flex justify-between text-xs text-slate-500">
                  <label htmlFor="speed">
                    Velocidad de simulación
                  </label>

                  <span>{speed.toFixed(1)}x</span>
                </div>

                <input
                  id="speed"
                  type="range"
                  min="0.2"
                  max="3"
                  step="0.1"
                  value={speed}
                  onChange={(event) => {
                    setSpeed(Number(event.target.value));
                  }}
                  className="w-full accent-indigo-400"
                />
              </div>
            </div>
          </div>
{/* =================================================
  11.7. PANEL INFORMATIVO LATERAL
================================================= */}
          <aside className="space-y-5">
            {/* Información general */}
            <div className="rounded-2xl border border-white/10 bg-[#101522] p-6">
              <h2 className="font-semibold">
                Sobre esta solución
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                {solution.description}
              </p>
              <div className="mt-6 space-y-4">
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-slate-500">
                    Número de cuerpos
                  </span>
                  <span className="text-sm">3</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-slate-500">
                    Geometría
                  </span>
                  <span className="text-sm">
                    {solution.geometry}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-slate-500">
                    Movimiento
                  </span>

                  <span className="text-sm">Periódico</span>
                </div>
              </div>
            </div>

            {/* Curiosidad científica */}
            <div
              className="rounded-2xl border p-6"
              style={{
                borderColor: `${solution.color}35`,
                backgroundColor: `${solution.color}0D`,
              }}
            >
              <h3
                className="font-semibold"
                style={{ color: solution.color }}
              >
                ¿Sabías que...?
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {solution.fact}
              </p>
            </div>
          </aside>
        </section>
{/* ===================================================
  11.8. EXPLICACIÓN CIENTÍFICA
=================================================== */}
<section className="relative mt-6 w-full overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-[#0e1529] p-8 shadow-[0_20px_60px_rgba(15,23,42,0.45)] md:p-10">
  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />

  <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
        Entendiendo la física
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-100 md:text-4xl">
        ¿Qué hace especial esta órbita?
      </h2>
    </div>
  </div>

  <div className="mt-6 space-y-5">
    <p className="leading-7 text-slate-300/90">
      El problema de los tres cuerpos estudia cómo se mueven tres objetos que
      interactúan mediante la gravedad. A diferencia del problema de dos
      cuerpos, no existe una solución analítica general que permita describir
      cualquier configuración.
    </p>
    <p className="leading-7 text-slate-300/90">
      Sin embargo, existen condiciones iniciales especiales que permiten
      obtener movimientos periódicos: después de cierto tiempo, los cuerpos
      vuelven a repetir su configuración. Las seis soluciones de esta galería
      son ejemplos de ese comportamiento.
    </p>
  </div>
</section>

{/* ===================================================
  11.9. NOTA TÉCNICA
=================================================== */}
        <div className="mt-12 rounded-xl border border-white/10 bg-[#101522] p-5">
          <p className="text-xs leading-6 text-slate-500">
            Nota: esta versión utiliza trayectorias paramétricas
            ilustrativas para representar visualmente cada solución.
            No constituye todavía una simulación numérica de las
            ecuaciones gravitacionales. Las condiciones iniciales
            y el integrador físico se incorporarán en el motor
            de simulación.
          </p>
        </div>
        <div className="mt-12">

        <Link
          href="/solutions"
          className="group mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-300 transition-all duration-200 hover:border-blue-400/50 hover:bg-blue-400/20 hover:text-white" >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">
            ←
          </span>
          Volver a todas las órbitas
        </Link>

        </div>
      </div>
{/* =====================================================
  12. FOOTER
===================================================== */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-7 text-xs text-slate-500 sm:flex-row sm:items-center lg:px-10">
          <p>© 2026 Gravitas.</p>
          <p>Construido con Next.js · TypeScript · Tailwind CSS</p>
          <p> Desarrollado por: José Manuel Díaz Dávila</p>
        </div>
      </footer>
    </main>
  );
}
