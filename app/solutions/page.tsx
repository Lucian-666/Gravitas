import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
/* =========================================================
  1. DATOS DE LAS SOLUCIONES
========================================================= */
const solutions = [
  {
    slug: "lagrange",
    number: "01",
    name: "Lagrange",
    subtitle: "Configuración triangular",
    description:
      "Tres cuerpos mantienen una configuración triangular estable gracias a una relación equilibrada entre sus movimientos.",
    difficulty: "Clásica",
    color: "#8B9CFF",
    tags: ["Equilibrio", "Simetría"],
    orbit: "triangle",
  },
  {
    slug: "figure-eight",
    number: "02",
    name: "Figure Eight",
    subtitle: "Órbita en forma de ocho",
    description:
      "Tres cuerpos de igual masa recorren una trayectoria compartida con forma de ocho.",
    difficulty: "Simétrica",
    color: "#66D9C2",
    tags: ["Simetría", "Igual masa"],
    orbit: "eight",
  },
  {
    slug: "butterfly-i",
    number: "03",
    name: "Butterfly I",
    subtitle: "Trayectoria de mariposa",
    description:
      "Una trayectoria periódica con una estructura visual semejante a las alas de una mariposa.",
    difficulty: "Compleja",
    color: "#F2A6C2",
    tags: ["Periódica", "Asimétrica"],
    orbit: "butterfly",
  },
  {
    slug: "goggles",
    number: "04",
    name: "Goggles",
    subtitle: "Órbita de gafas",
    description:
      "Una solución con dos regiones orbitales conectadas que recuerdan a unas gafas.",
    difficulty: "Compleja",
    color: "#F0BD76",
    tags: ["Dos lóbulos", "Periódica"],
    orbit: "goggles",
  },
  {
    slug: "moth-i",
    number: "05",
    name: "Moth I",
    subtitle: "Órbita de polilla",
    description:
      "Una configuración periódica caracterizada por una trayectoria entrelazada y dinámica.",
    difficulty: "Avanzada",
    color: "#B9A1FF",
    tags: ["Periódica", "Simetría"],
    orbit: "moth",
  },
  {
    slug: "yin-yang-i",
    number: "06",
    name: "Yin-Yang I",
    subtitle: "Equilibrio dinámico",
    description:
      "Una solución orbital con una geometría entrelazada que recuerda al símbolo del yin-yang.",
    difficulty: "Avanzada",
    color: "#8BD5F5",
    tags: ["Simetría", "Entrelazada"],
    orbit: "yin-yang",
  },
];
/* =========================================================
  2. COMPONENTE DE PREVISUALIZACIÓN DE ÓRBITAS
=========================================================
Este componente dibuja las trayectorias mediante SVG.
El atributo "type" determina qué trayectoria se muestra.*/
type OrbitPreviewProps = {
  type: string;
  color: string;
};

function OrbitPreview({ type, color }: OrbitPreviewProps) {
  // Trayectorias SVG disponibles.
  const paths: Record<string, string> = {
    triangle:
      "M150 35 C220 35 260 155 150 165 C40 155 80 35 150 35 Z",
    eight:
      "M150 100 C150 20 270 20 270 100 C270 180 150 180 150 100 C150 20 30 20 30 100 C30 180 150 180 150 100",
    butterfly:
      "M150 100 C70 10 20 60 75 110 C20 160 70 190 150 100 C230 10 280 60 225 110 C280 160 230 190 150 100",
    goggles:
      "M150 100 C120 30 40 30 40 100 C40 170 120 170 150 100 C180 30 260 30 260 100 C260 170 180 170 150 100",
    moth:
      "M150 100 C80 20 20 70 70 130 C110 180 180 160 150 100 C120 40 190 20 230 70 C280 130 220 180 150 100",
    "yin-yang":
      "M150 30 C250 30 270 170 150 170 C30 170 50 30 150 30 C210 30 220 80 150 100 C80 120 90 170 150 170",
  };
  // Si no existe el tipo solicitado, se muestra la órbita en forma de ocho.
  const selectedPath = paths[type] || paths.eight;

  return (
    <svg
      viewBox="0 0 300 200"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Previsualización de la órbita ${type}`}
    >
      {/* Fondo del área de dibujo */}
      <rect
        x="0"
        y="0"
        width="300"
        height="200"
        rx="18"
        fill="#0D1425"
      />
      {/* Patrón decorativo de puntos */}
      <defs>
        <pattern
          id={`grid-${type}`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="1"
            cy="1"
            r="1"
            fill="#64748B"
            opacity="0.25"
          />
        </pattern>
      </defs>

      <rect
        width="300"
        height="200"
        fill={`url(#grid-${type})`}
      />

      {/* Trayectoria principal */}
      <path
        d={selectedPath}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />

      {/* Cuerpos celestes */}
      <circle cx="150" cy="100" r="6" fill="#FFFFFF" />

      <circle
        cx="75"
        cy="65"
        r="5"
        fill={color}
      />

      <circle
        cx="225"
        cy="135"
        r="5"
        fill={color}
      />
    </svg>
  );
}
/* =========================================================
  3. COMPONENTE PRINCIPAL DE LA PÁGINA
========================================================= */
export default function SolutionsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070B16] text-white">
{/* =====================================================
  4. FONDO DECORATIVO
===================================================== */}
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
  5. HEADER
===================================================== */}
      <header className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="h-11 w-11 overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <Image
                src="/gravitas.jpeg"
                alt="Logo de Gravitas"
                width={50}
                height={50}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-xl font-black tracking-[0.2em]">
              GRAVITAS
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link
              href="/learn"
              className="text-slate-400 transition hover:text-white"
            >
              Aprende
            </Link>

            <Link
              href="/solutions"
              className="font-semibold text-blue-400 transition hover:text-blue-300"
            >
              Explora
            </Link>
          </nav>
          <div className="hidden rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-medium text-blue-300 sm:block">
            Laboratorio interactivo
          </div>
        </div>
      </header>
{/* =====================================================
  6. HERO
===================================================== */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-24">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
          <span className="h-2 w-2 rounded-full bg-blue-400" />
          El problema de los tres cuerpos
        </div>
        <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
          Seis soluciones.
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
            Infinitas posibilidades.
          </span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-400">
          Explora algunas de las configuraciones más fascinantes
          del problema de los tres cuerpos y descubre cómo tres
          objetos pueden generar movimientos orbitales sorprendentes.
        </p>

        {/* Indicadores numéricos */}
        <div className="mt-12 flex flex-wrap gap-12">
          <div>
            <p className="text-4xl font-black text-white">
              06
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Soluciones
            </p>
          </div>

          <div>
            <p className="text-4xl font-black text-white">
              03
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Cuerpos
            </p>
          </div>
        </div>
      </section>
{/* =====================================================
  7. GALERÍA DE SOLUCIONES
=====================================================
Se generan automáticamente las seis tarjetas utilizando el método map(). */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-28">

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">
              Biblioteca orbital
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Explora las trayectorias
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-500">
            Cada solución representa una forma distinta de organizar
            el movimiento de tres cuerpos bajo la gravedad.
          </p>
        </div>

        {/* Cuadrícula de tarjetas */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => {
            // Estilo dinámico para el color de cada solución.
            const cardStyle = {
              "--orbit-color": solution.color,
            } as CSSProperties;

            return (
              <Link
                key={solution.slug}
                href={`/solutions/${solution.slug}`}
                style={cardStyle}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0C1322]/80 transition duration-300 hover:-translate-y-2 hover:border-[var(--orbit-color)]/50 hover:bg-[#111B2E]"
              >
                {/* Previsualización de la órbita */}
                <div className="relative h-52 overflow-hidden border-b border-white/5 p-3">
                  <div className="absolute left-6 top-6 z-10 rounded-full border border-white/10 bg-[#070B16]/80 px-3 py-1 text-xs font-semibold text-slate-400">
                    {solution.number}
                  </div>
                  <OrbitPreview
                    type={solution.orbit}
                    color={solution.color}
                  />
                </div>

                {/* Información de la solución */}
                <div className="p-6">
                  {/* Dificultad */}
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="text-xs font-bold uppercase tracking-widest"
                      style={{ color: solution.color }}
                    >
                      {solution.difficulty}
                    </span>
                    <span className="text-xs text-slate-600">
                      03 cuerpos
                    </span>

                  </div>
                  {/* Nombre y subtítulo */}
                  <h3 className="text-2xl font-bold transition group-hover:text-[var(--orbit-color)]">
                    {solution.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-400">
                    {solution.subtitle}
                  </p>
                  {/* Descripción */}
                  <p className="mt-5 min-h-[72px] text-sm leading-relaxed text-slate-500">
                    {solution.description}
                  </p>
                  {/* Etiquetas */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {solution.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {/* Enlace de acceso */}
                  <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-sm font-semibold text-white">
                      Explorar solución
                    </span>
                    <span
                      className="text-xl transition duration-300 group-hover:translate-x-2"
                      style={{ color: solution.color }}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
{/* =====================================================
  8. FOOTER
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