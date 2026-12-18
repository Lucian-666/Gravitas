
import { Suspense } from "react";
import SolutionDetailClient from "./SolutionDetailClient";

// Rutas que Next.js puede generar estáticamente.
export function generateStaticParams() {
  return [
    { slug: "lagrange" },
    { slug: "figure-eight" },
    { slug: "butterfly-i" },
    { slug: "goggles" },
    { slug: "moth-i" },
    { slug: "yin-yang-i" },
  ];
}

// Componente de servidor que resuelve el slug.
async function SolutionContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <SolutionDetailClient slug={slug} />;
}

// Página principal.
export default function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#080B14] text-white">
          <p className="text-sm text-gray-400">
            Cargando Gravity Lab...
          </p>
        </main>
      }
    >
      <SolutionContent params={params} />
    </Suspense>
  );
}
