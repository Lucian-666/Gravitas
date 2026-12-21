
// ============================================================
// 1. IMPORTACIONES
// ============================================================
import Link from "next/link";
import Image from "next/image";
// ============================================================
// 2. CONFIGURACIÓN DE LAS SECCIONES PRINCIPALES
// ============================================================
// Creamos un array de objetos que almacena la información
// de cada módulo que aparecerá en la página principal.
const sections = [
  {
    number: "01",
    title: "Aprende la gravedad",
    subtitle: "Descubre las leyes que gobiernan el universo.",
    description:
      "Comprende cómo interactúan los cuerpos celestes, descubre la ley de Newton y experimenta con la masa y la distancia mediante un simulador interactivo.",
    href: "/learn",
    label: "Explorar la gravedad",
    icon: "◉",
    tags: ["Ley de Newton", "Masa", "Distancia"],
    visual: "gravity",
  },
  {
    number: "02",
    title: "Explora los tres cuerpos",
    subtitle: "Tres cuerpos. Infinitas posibilidades.",
    description:
      "Adéntrate en uno de los problemas más fascinantes de la física. Descubre seis soluciones orbitales periódicas y observa cómo interactúan tres cuerpos celestes.",
    href: "/solutions",
    label: "Ver las soluciones",
    icon: "◎",
    tags: ["Órbitas", "Simulación", "Física"],
    visual: "orbits",
  },
];
// ============================================================
// 3. COMPONENTE PRINCIPAL HOME
// ============================================================
// Definimos y exportamos el componente Home
// Es un componente de React que devuelve toda la estructura
export default function Home() {
  return (
// ========================================================
// 4. CONTENEDOR PRINCIPAL
// ========================================================
    <main className="relative min-h-screen overflow-hidden bg-[#070B16] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(#94a3b8 0.7px, transparent 0.7px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>
{/* ======================================================
  5. HEADER
====================================================== */}
      <header className="relative z-10 border-b border-white/10">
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
          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <Link href="/learn" className="transition hover:text-white">Aprende</Link>
            <Link href="/solutions" className="transition hover:text-white">Explora</Link>
          </div>
        </nav>
      </header>
{/* ======================================================
  6. HERO
====================================================== */}
      <section className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-20 text-center lg:px-10">
        <div className="mx-auto w-full">
          <h1 className="w-full text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            La fuerza invisible que da orden al {" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              COSMOS
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
            De la caída de una manzana al baile de las galaxias: la gravedad gobierna
            cada movimiento del cosmos. Experimenta con sus leyes y descubre cómo funciona.
          </p>
        </div>
      </section>
{/* ======================================================
  7. SECCIÓN DE MÓDULOS PRINCIPALES
====================================================== */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-10 lg:px-10">
        <div className="mb-10 flex w-full flex-col items-center gap-4 px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            ELIGE TU EXPERIENCIA
          </p>

          <div className="flex w-full items-center justify-center gap-4">
            <span className="h-px flex-1 max-w-40 bg-gradient-to-r from-transparent to-blue-400/50" />
            <h2 className="flex items-center gap-2.5 text-xl font-semibold uppercase tracking-[0.28em] text-slate-200 md:text-2xl">
              <span>Explora Gravitas</span>
            </h2>
            <span className="h-px flex-1 max-w-40 bg-gradient-to-l from-transparent to-blue-400/50" />
          </div>

          <p className="w-full text-base leading-7 text-slate-400 md:text-lg">
            Dos formas de descubrir cómo las fuerzas gravitatorias dan forma
            al universo.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {sections.map((section) => (
            <Link
              key={section.number}
              href={section.href}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.06] sm:p-9"
            >
              <div className="relative mb-10 flex h-52 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-[#111b32]">
                {section.visual === "gravity" ? (
                  <>
                    {/* Órbitas circulares representadas mediante bordes */}
                    <div className="absolute h-44 w-44 rounded-full border border-blue-400/10" />
                    <div className="absolute h-32 w-32 rounded-full border border-blue-400/20" />
                    {/* Cuerpo celeste principal */}
                    <div className="absolute h-20 w-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 shadow-[0_0_60px_rgba(59,130,246,0.5)]" />
                    {/* Segundo cuerpo celeste de menor tamaño */}
                    <div className="absolute right-[25%] top-[25%] h-8 w-8 rounded-full bg-gradient-to-br from-cyan-200 to-cyan-600 shadow-[0_0_30px_rgba(34,211,238,0.6)]" />
                    {/* Pequeños puntos decorativos que representan estrellas */}
                    <div className="absolute left-[22%] bottom-[23%] h-2 w-2 rounded-full bg-white/70" />
                    <div className="absolute right-[17%] bottom-[22%] h-1.5 w-1.5 rounded-full bg-white/60" />
                    {/* Identificador visual del módulo */}
                    <span className="absolute bottom-4 left-5 text-xs tracking-widest text-blue-300/70">
                    FUERZA GRAVITATORIA
                    </span>
                  </>
                ) : (
                  <>
                    {/* Circunferencias que representan las órbitas */}
                    <div className="absolute h-40 w-40 rounded-full border border-violet-400/20" />
                    <div className="absolute h-28 w-28 rounded-full border border-cyan-400/20" />
                    <div className="absolute h-16 w-16 rounded-full border border-blue-400/20" />
                    {/* Tres cuerpos celestes de diferentes colores */}
                    <div className="absolute h-5 w-5 rounded-full bg-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.8)]" />
                    <div className="absolute left-[27%] top-[28%] h-4 w-4 rounded-full bg-violet-400 shadow-[0_0_25px_rgba(167,139,250,0.8)]" />
                    <div className="absolute bottom-[26%] right-[27%] h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_25px_rgba(96,165,250,0.8)]" />
                    {/* Identificador visual del módulo */}
                    <span className="absolute bottom-4 left-5 text-xs tracking-widest text-violet-300/70">
                      SISTEMA DE TRES CUERPOS
                    </span>
                  </>
                )}
              </div>

              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-widest text-blue-400">
                  MÓDULO {section.number}
                </span>
                <span className="text-2xl text-slate-500 transition group-hover:translate-x-1 group-hover:text-white">
                  →
                </span>
              </div>

              <h3 className="text-2xl font-bold sm:text-3xl mb-6 flex items-center justify-center gap-4">
                {section.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-slate-300">
                {section.subtitle}
              </p>
              <p className="mt-4 min-h-20 text-sm leading-7 text-slate-400">
                {section.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {section.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition group-hover:gap-4">
                {section.label}
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
{/* ======================================================
  8. PIE DE PÁGINA (FOOTER)
====================================================== */}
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
