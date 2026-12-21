"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import TutorSection from "./TutorSection";

const G = 6.6743e-11;

export default function LearnPage() {
  const [mass1, setMass1] = useState(5.972);
  const [mass2, setMass2] = useState(7.348);
  const [distance, setDistance] = useState(384400);
// ==========================================================
// 1. CÁLCULO DE LA FUERZA GRAVITATORIA
// // ==========================================================
// // useMemo memoriza el resultado del cálculo de la fuerza.
//
// La fórmula utilizada es la ley de gravitación universal:  
// Math.pow(distance * 1000, 2) calcula el cuadrado
// de la distancia expresada en metros.
// Las dependencias [mass1, mass2, distance] indican que
// el cálculo se actualiza cuando cambia cualquiera
// de los tres parámetros del simulador.
  const gravityForce = useMemo(() => {
    return (
      (G * mass1 * 1e24 * mass2 * 1e22) /
      Math.pow(distance * 1000, 2)
    );
  }, [mass1, mass2, distance]);
  // Esta función recibe un número y lo convierte a notación
  // científica con cuatro cifras decimales.
  // La notación científica facilita la lectura de cantidades
  // muy grandes o muy pequeñas, como las fuerzas gravitatorias.
  // Ejemplo:
  // 123456789 -> 1.2346e+8
  const formatForce = (value: number) => {
    return value.toExponential(4);
  };
  const resetSimulator = () => {
    setMass1(5.972);
    setMass2(7.348);
    setDistance(384400);
  };
  const initialForce =
    (G * 5.972e24 * 7.348e22) /
    Math.pow(384400000, 2);
  // Dividimos la fuerza actual entre la fuerza inicial.
  // El resultado indica cuántas veces es mayor o menor
  // la fuerza actual respecto a la configuración inicial.
  const forceRatio = gravityForce / initialForce;
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070B16] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute right-0 top-[500px] h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>
{/* ======================================================
  2. HEADER
====================================================== */}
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
            <Link href="/learn" className="font-semibold text-blue-400">Aprende</Link>
            <Link href="/solutions"className="text-slate-400 transition hover:text-white">Explora</Link>
          </div>
        </nav>
      </header>
{/* ======================================================
  3. HERO 
====================================================== */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="relative mx-auto max-w-8xl px-6 py-20 lg:py-6">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-300 underline decoration-blue-400/60 underline-offset-4">
            MÓDULO 01 · FUNDAMENTOS DE LA GRAVEDAD
          </div>
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Todo en el universo{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              se atrae
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-3xl  text-center text-base leading-8 text-slate-400 sm:text-lg">
            Descubre la fuerza invisible que mantiene los planetas en
            órbita, hace caer los objetos y conecta todos los cuerpos
            del universo.
          </p>
          <a href="#simulador" className="mx-auto mt-9 flex w-fit items-center gap-3 rounded-xl bg-blue-500 px-6 py-3 font-semibold transition hover:bg-blue-400">
            Experimentar con la gravedad
            <span>↓</span>
          </a>
        </div>
      </section>

<section className="mx-auto max-w-7xl px-6 py-6">
    <div className="mb-6 flex items-center justify-center gap-4">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-blue-400/50" />
      <h2 className="flex items-center gap-2.5 text-base font-semibold uppercase tracking-[0.28em] text-slate-200">
        <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text font-mono text-base font-bold text-transparent">
          01
        </span>
        <span className="text-blue-400/60">/</span>
        <span>El concepto</span>
      </h2>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-blue-400/50" />
    </div>
    <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
      <div className="flex h-full flex-col justify-center rounded-3xl border border-white/10 bg-slate-950/40 p-8">
        <h2 className="text-3xl font-bold leading-tight md:text-3xl">
          ¿Qué es la gravedad?
        </h2>
        <p className="mt-6 leading-8 text-slate-400">
          La gravedad es una fuerza de atracción que existe entre
          todos los objetos que tienen masa. No importa si hablamos
          de una pequeña piedra, un planeta o una estrella: todos
          los cuerpos se atraen entre sí.
        </p>
        <p className="mt-4 leading-8 text-slate-400">
          Cuanta más masa tienen dos objetos, mayor es la fuerza
          con la que se atraen. Sin embargo, cuanto mayor es la
          distancia que los separa, menor es esa fuerza.
        </p>
      </div>

    <div className="relative flex h-full min-h-80 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-[#101a31]">
      <div className="absolute h-64 w-64 rounded-full border border-blue-400/10" />
      <div className="absolute h-48 w-48 rounded-full border border-blue-400/20" />
      <div className="h-32 w-32 rounded-full bg-gradient-to-br from-blue-300 via-blue-600 to-blue-900 shadow-[0_0_80px_rgba(59,130,246,0.4)]" />
      <div className="absolute right-[20%] top-[25%] h-10 w-10 rounded-full bg-gradient-to-br from-cyan-200 to-cyan-600 shadow-[0_0_35px_rgba(34,211,238,0.6)]" />
      <span className="absolute bottom-5 text-xs font-bold tracking-widest text-slate-500">
        GRAVITATIONAL ATTRACTION
      </span>
    </div>
  </div>

  <div className="mt-8 w-full rounded-2xl border border-blue-400/20 bg-blue-400/5 p-6">
    <p className="font-semibold text-blue-300">
      ¿Sabías que...?
    </p>
    <p className="mt-2 text-sm leading-7 text-slate-400">
      Tú también ejerces una fuerza gravitatoria sobre la
      Tierra. Sin embargo, debido a tu pequeña masa en
      comparación con la del planeta, el efecto resulta
      prácticamente imperceptible.
    </p>
  </div>
</section>


      <section className="border-y border-white/10 bg-white/[0.02]">

        <div className="mx-auto max-w-7xl px-6 py-6">
          <div className="mb-6">
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-blue-400/50" />
            <h2 className="flex items-center gap-2.5 text-base font-semibold uppercase tracking-[0.28em] text-slate-200">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text font-mono text-base font-bold text-transparent">
                02
              </span>
              <span className="text-blue-400/60">/</span>
              <span>LA LEY DE NEWTON</span>
            </h2>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-blue-400/50" />
          </div>
            <h2 className="text-3xl font-bold md:text-3xl">
              Una fórmula que explica el universo
            </h2>

            <p className="mt-4 max-w-5xl leading-7 text-slate-400">
              Isaac Newton describió matemáticamente cómo se atraen
              dos cuerpos mediante una relación entre sus masas y
              la distancia que los separa.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-500/10 to-violet-500/5 p-8 text-center md:p-10">
            <p className="mb-5 font-bold text-xs tracking-widest text-blue-400">
              LEY DE GRAVITACIÓN UNIVERSAL
            </p>
            <div className="text-5xl font-bold tracking-tight md:text-7xl">
              F = G ·{" "}
              <span className="inline-flex flex-col items-center align-middle text-center text-3xl md:text-5xl">
                <span>m₁ · m₂</span>
                <span className="mt-2 w-full border-t-2 border-blue-400 pt-2">
                  r²
                </span>
              </span>
            </div>
            <p className="mt-8 text-sm text-slate-400">
              La fuerza gravitatoria depende del producto de las
              masas y del cuadrado de la distancia.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                symbol: "F",
                title: "Fuerza",
                description:
                  "La intensidad de la atracción gravitatoria, medida en newtons.",
              },
              {
                symbol: "G",
                title: "Constante universal",
                description:
                  "6,67430 × 10⁻¹¹ N·m²/kg².",
              },
              {
                symbol: "m₁ · m₂",
                title: "Las masas",
                description:
                  "La masa de cada uno de los dos cuerpos, expresada en kg.",
              },
              {
                symbol: "r²",
                title: "Distancia al cuadrado",
                description:
                  "El cuadrado de la distancia entre los centros de ambos cuerpos.",
              },
            ].map((item) => (
              // Tarjeta individual de cada variable.
              // key={item.symbol} identifica cada elemento.
              <div
                key={item.symbol}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >

                <span className="text-3xl font-bold text-blue-400">
                  {item.symbol}
                </span>
                <h3 className="mt-4 font-semibold">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* ======================================================
  4. SIMULADOR INTERACTIVO DE GRAVEDAD
====================================================== */}
      <section id="simulador" className="mx-auto max-w-7xl px-6 py-6">
        <div className="mb-8">
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-blue-400/50" />
          <h2 className="flex items-center gap-2.5 text-base font-semibold uppercase tracking-[0.28em] text-slate-200">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text font-mono text-base font-bold text-transparent">
              03
            </span>
            <span className="text-blue-400/60">/</span>
            <span>EXPERIMENTA</span>
          </h2>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-blue-400/50" />
        </div>
          <h2 className="mb-6 flex items-center justify-center gap-4">
            Laboratorio de gravedad
          </h2>
          <p className="mt-4 leading-7 text-slate-400 mb-6 flex items-center justify-center gap-4">
            Ahora tienes el control. Modifica las masas y la distancia
            entre dos cuerpos y observa cómo cambia la fuerza
            gravitatoria en tiempo real.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
{/* ==================================================
  5. PANEL DE CONTROLES
================================================== */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-xl font-bold">
                Parámetros del sistema
              </h3>
              <button
                onClick={resetSimulator}
                className="text-sm transition hover:text-blue-300 mb-6 flex w-fit items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2  font-bold uppercase tracking-widest text-blue-400">
                ↺ Reiniciar
              </button>
            </div>
            <div className="space-y-9">
              <div>
                <div className="mb-4 flex justify-between">
                  <label htmlFor="mass1" className="text-sm font-medium">
                    Masa del cuerpo A
                  </label>
                  <span className="font-mono text-sm text-blue-300">
                    {mass1.toFixed(2)} × 10²⁴ kg
                  </span>
                </div>
                <input
                  id="mass1"
                  type="range"
                  min="0.1"
                  max="20"
                  step="0.1"
                  value={mass1}
                  onChange={(e) => setMass1(Number(e.target.value))}
                  className="w-full cursor-pointer accent-blue-500"
                />

                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>0,1</span>
                  <span>20 × 10²⁴ kg</span>
                </div>
              </div>

              <div>
                <div className="mb-4 flex justify-between">
                  <label htmlFor="mass2" className="text-sm font-medium">
                    Masa del cuerpo B
                  </label>
                  <span className="font-mono text-sm text-cyan-300">
                    {mass2.toFixed(2)} × 10²² kg
                  </span>
                </div>

                <input
                  id="mass2"
                  type="range"
                  min="0.1"
                  max="20"
                  step="0.1"
                  value={mass2}
                  onChange={(e) => setMass2(Number(e.target.value))}
                  className="w-full cursor-pointer accent-cyan-500"
                />
                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>0,1</span>
                  <span>20 × 10²² kg</span>
                </div>
              </div>

              <div>
                <div className="mb-4 flex justify-between">
                  <label htmlFor="distance" className="text-sm font-medium">
                    Distancia entre cuerpos
                  </label>
                  {/* 
                    toLocaleString("es-ES") adapta el formato
                    numérico a la configuración española.
                    Por ejemplo:
                    384400 -> 384.400
                  */}
                  <span className="font-mono text-sm text-violet-300">
                    {distance.toLocaleString("es-ES")} km
                  </span>
                </div>

                <input
                  id="distance"
                  type="range"
                  min="10000"
                  max="1000000"
                  step="10000"
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="w-full cursor-pointer accent-violet-500"
                />

                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>10.000 km</span>
                  <span>1.000.000 km</span>
                </div>
              </div>
            </div>

            <div className="mt-9 rounded-2xl border border-white/10 bg-[#070B16] p-5">
              <p className="text-xs tracking-widest text-slate-500">
                FÓRMULA APLICADA
              </p>
              <p className="mt-3 font-mono text-sm text-blue-300">
                F = G × (m₁ × m₂) / r²
              </p>
              <p className="mt-3 text-xs leading-6 text-slate-500">
                Los valores se convierten a unidades del Sistema
                Internacional antes de realizar el cálculo.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="relative flex min-h-72 flex-1 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-[#101a31]">
              <div className="absolute h-56 w-56 rounded-full border border-blue-400/10" />
              <div className="absolute h-40 w-40 rounded-full border border-blue-400/10" />
              <div className="absolute left-[17%] flex flex-col items-center gap-3">

                <div
                  className="rounded-full bg-gradient-to-br from-blue-300 to-blue-700 shadow-[0_0_50px_rgba(59,130,246,0.5)]"
                  style={{
                    width: `${Math.min(75, 35 + mass1 * 1.5)}px`,
                    height: `${Math.min(75, 35 + mass1 * 1.5)}px`,
                  }}
                />
                <span className="text-xs text-blue-300">
                  CUERPO A
                </span>

              </div>
              {/*
                El cuerpo B aparece en el lado derecho.
                Su tamaño depende de mass2 y se actualiza
                automáticamente cuando cambia su masa.
                Math.min limita sus dimensiones a 65 píxeles.
              */}
              <div className="absolute right-[17%] flex flex-col items-center gap-3">

                <div
                  className="rounded-full bg-gradient-to-br from-cyan-200 to-cyan-600 shadow-[0_0_50px_rgba(34,211,238,0.5)]"
                  style={{
                    width: `${Math.min(65, 30 + mass2 * 1.5)}px`,
                    height: `${Math.min(65, 30 + mass2 * 1.5)}px`,
                  }}
                />

                <span className="text-xs text-cyan-300">
                  CUERPO B
                </span>
              </div>
              <div className="absolute left-[32%] right-[32%] top-1/2 border-t border-dashed border-white/40" />
              <span className="absolute top-5 text-xs tracking-widest text-slate-500">
                INTERACCIÓN GRAVITATORIA
              </span>
            </div>

            <div className="rounded-3xl border border-blue-400/20 bg-blue-500/[0.07] p-7">
              <p className="text-xs font-semibold tracking-widest text-blue-300">
                FUERZA GRAVITATORIA RESULTANTE
              </p>
              <div className="mt-4 break-all text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {formatForce(gravityForce)}
              </div>
              <p className="mt-3 text-sm text-slate-400">
                Newtons (N)
              </p>
              {/*
                Muestra la relación entre la fuerza actual
                y la fuerza correspondiente a los valores
                iniciales del simulador.
                forceRatio se actualiza cada vez que cambia
                gravityForce.
                toFixed(3) limita la visualización a tres decimales.
              */}

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-sm text-slate-400">
                  Comparación respecto a la configuración inicial:
                </p>
                <p className="mt-2 text-xl font-bold text-cyan-300">
                  {forceRatio.toFixed(3)} veces
                </p>

                <p className="mt-3 text-xs leading-6 text-slate-500">
                  Cambia las masas o la distancia para comprobar
                  cómo varía la intensidad de la atracción.
                </p>

                
              </div>
            </div>
          </div>

        </div>

        <TutorSection
          context={{
            mass1: mass1,
            mass2: mass2,
            distance: distance,
            force: gravityForce,
            forceRatio: forceRatio,
          }}
        />
        
      </section>
{/* ======================================================
  6. CONCLUSIONES Y APRENDIZAJE
====================================================== */}
      <section className="border-t border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-blue-400/50" />
            <h2 className="flex items-center gap-2.5 text-base font-semibold uppercase tracking-[0.28em] text-slate-200">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text font-mono text-base font-bold text-transparent">
                04
              </span>
              <span className="text-blue-400/60">/</span>
              <span>LO QUE HAS APRENDIDO</span>
            </h2>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-blue-400/50" />
          </div>
          <h2 className="mb-6 flex items-center justify-center gap-4">
            Tres ideas fundamentales
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Más masa, más gravedad",
                description:
                  "Si duplicas la masa de uno de los cuerpos, la fuerza gravitatoria también se duplica.",
              },
              {
                number: "02",
                title: "Más distancia, menos fuerza",
                description:
                  "Si duplicas la distancia, la fuerza se reduce a una cuarta parte.",
              },
              {
                number: "03",
                title: "Todo está conectado",
                description:
                  "Todos los objetos con masa interactúan gravitatoriamente, independientemente de su tamaño.",
              },
            ].map((item) => (

              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
              >

                <span className="text-sm font-bold text-blue-400">
                  {item.number}
                </span>
                <h3 className="mt-5 text-xl font-bold">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
{/* ==================================================
  7. ENLACE AL SIGUIENTE MÓDULO
================================================== */}
          <div className="mt-12 flex flex-col items-center rounded-3xl border border-violet-400/20 bg-violet-500/[0.05] p-10 text-center">
            <p className="text-xs tracking-widest text-violet-300">
              SIGUIENTE DESTINO
            </p>
            <h3 className="mt-4 text-2xl font-bold">
              El fascinante problema de los tres cuerpos
            </h3>
            <p className="mt-4 max-w text-sm leading-7 text-slate-400">
              Ahora que conoces la gravedad, descubre qué sucede
              cuando tres cuerpos interactúan simultáneamente.
            </p>
            <Link
              href="/solutions"
              className="mt-7 rounded-xl bg-violet-500 px-7 py-3 font-semibold transition hover:bg-violet-400"
            >
              Explorar las seis soluciones →
            </Link>
          </div>
        </div>
      </section>
{/* ======================================================
  8. FOOTER - PIE DE PÁGINA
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