"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";

type TutorContext = {
  mass1: number;
  mass2: number;
  distance: number;
  force: number;
  forceRatio: number;
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
};

type TutorSectionProps = {
  context: TutorContext;
};

const SUGGESTIONS = [
  "¿Por qué la fuerza disminuye al aumentar la distancia?",
  "Explícame la fórmula de Newton con mis valores actuales.",
  "¿Qué ocurre si duplico una de las masas?",
];

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "¡Hola! Soy el tutor de Gravitas. Puedo explicarte la ley de gravitación universal y analizar contigo los valores de tu simulador. ¿Qué te gustaría entender?",
  timestamp: "Listo",
};

function formatCompact(value: number) {
  if (!Number.isFinite(value)) return "—";
  if (Math.abs(value) >= 1e6 || (Math.abs(value) > 0 && Math.abs(value) < 1e-3)) {
    return value.toExponential(2);
  }
  return value.toLocaleString("es-ES", { maximumFractionDigits: 2 });
}

export default function TutorSection({ context }: TutorSectionProps) {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);

  const threadRef = useRef<HTMLDivElement>(null);
  const messageSeqRef = useRef(1);

  useEffect(() => {
    const el = threadRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  function nextId(prefix: "user" | "assistant") {
    messageSeqRef.current += 1;
    return `${prefix}-${messageSeqRef.current}`;
  }

  function currentTimeLabel() {
    return new Intl.DateTimeFormat("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  }

  function resetConversation() {
    if (loading) return;
    setMessages([INITIAL_MESSAGE]);
    setError("");
    setLastFailedMessage(null);
  }

  async function sendMessage(
    event?: FormEvent<HTMLFormElement>,
    suggestedMessage?: string
  ) {
    event?.preventDefault();

    const message = (suggestedMessage ?? input).trim();
    if (!message || loading) return;

    const previousMessages = messages;
    const userMessage: Message = {
      id: nextId("user"),
      role: "user",
      content: message,
      timestamp: currentTimeLabel(),
    };

    setMessages([...previousMessages, userMessage]);
    setInput("");
    setError("");
    setLastFailedMessage(null);
    setLoading(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          context,
          history: previousMessages.slice(-8).map(({ role, content }) => ({
            role,
            content,
          })),
        }),
      });

      const data: { answer?: string; error?: string } = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo obtener una respuesta.");
      }
      if (!data.answer?.trim()) {
        throw new Error("El tutor ha devuelto una respuesta vacía.");
      }

      const assistantMessage: Message = {
        id: nextId("assistant"),
        role: "assistant",
        content: data.answer,
        timestamp: currentTimeLabel(),
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ha ocurrido un error inesperado."
      );
      setLastFailedMessage(message);
    } finally {
      setLoading(false);
    }
  }

  const telemetryItems = [
    { label: "m₁", value: formatCompact(context.mass1) },
    { label: "m₂", value: formatCompact(context.mass2) },
    { label: "r", value: formatCompact(context.distance) },
    { label: "F", value: `${formatCompact(context.force)} N` },
    { label: "F/F₀", value: `${formatCompact(context.forceRatio)}×` },
  ];

  return (
    <section id="tutor" className="mt-12 border-t border-white/10 pt-8">
      <div className="mx-auto max-w-4xl">
        {/* Encabezado de sección */}
        <header className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-400/60" />
            <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
              GRAVI<span className="text-blue-400">TAS</span>{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Tutor
              </span>
            </h2>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-400/60" />
          </div>

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Aprendizaje asistido por IA
          </span>

          <p className="mt-3.5 max-w-2xl text-base leading-7 text-slate-400">
            Pregunta sobre gravitación universal. El tutor toma en cuenta los
            valores actuales de tu experimento para darte explicaciones
            contextualizadas.
          </p>
        </header>

        {/* Contenedor principal del chat */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-2xl shadow-slate-950/60 backdrop-blur">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/50 px-5 py-4">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-cyan-400/30 bg-slate-900 ring-2 ring-cyan-400/10">
                <Image
                  src="/gravitas.jpeg"
                  alt="Logo Gravitas"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <p className="text-lg font-medium text-white">Tutor de física</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {loading ? "Analizando" : "Disponible"}
                  </span>
                </div>
                <p className="text-sm text-slate-400">
                  Gemini · Ley de gravitación universal
                </p>
              </div>
            </div>

            {messages.length > 1 && (
              <button
                type="button"
                onClick={resetConversation}
                disabled={loading}
                className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white disabled:opacity-40"
              >
                Nueva charla
              </button>
            )}
          </div>

          {/* Telemetría sincronizada del simulador */}
          <div
            aria-label="Valores actuales del simulador"
            className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-slate-900/60 px-5 py-3"
          >
            <span className="mr-1 text-xs font-medium uppercase tracking-wider text-slate-500">
              Contexto activo:
            </span>
            {telemetryItems.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300"
              >
                <span className="text-cyan-400">{item.label}</span>
                <span>{item.value}</span>
              </span>
            ))}
          </div>

          {/* Historial de mensajes */}
          <div
            ref={threadRef}
            className="flex max-h-[480px] min-h-[290px] flex-col gap-4 overflow-y-auto bg-gradient-to-b from-slate-900/30 to-slate-950/40 p-5"
            aria-live="polite"
            aria-label="Conversación con el tutor"
          >
            {messages.map((message) => {
              const isUser = message.role === "user";

              return (
                <div
                  key={message.id}
                  className={`flex items-end gap-2.5 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-xs font-semibold text-cyan-300">
                      G
                    </div>
                  )}

                  <div className="flex max-w-[85%] flex-col gap-1">
                    <div
                      className={`whitespace-pre-wrap rounded-2xl px-4 py-3.5 text-base leading-7 ${
                        isUser
                          ? "rounded-br-sm bg-gradient-to-br from-cyan-500/25 to-blue-500/20 text-cyan-50 ring-1 ring-cyan-400/30"
                          : "rounded-bl-sm border border-white/10 bg-slate-800/90 text-slate-100 shadow-sm"
                      }`}
                    >
                      {message.content}
                    </div>
                    <span
                      className={`px-1 text-xs text-slate-500 ${
                        isUser ? "text-right" : "text-left"
                      }`}
                    >
                      {isUser ? "Tú" : "Tutor"} · {message.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div
                className="flex items-center gap-2.5 self-start"
                role="status"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-xs font-semibold text-cyan-300">
                  G
                </div>
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-white/10 bg-slate-800/90 px-4 py-3.5 text-base text-slate-300">
                  <span>El tutor está pensando</span>
                  <span className="inline-flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" />
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Sugerencias iniciales */}
          {messages.length === 1 && !loading && (
            <div className="border-t border-white/5 bg-slate-900/50 px-5 py-4">
              <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-slate-400">
                Preguntas sugeridas
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(undefined, suggestion)}
                    className="rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5 text-left text-sm text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-cyan-200"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Error con reintento */}
          {error && (
            <div
              className="mx-5 my-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-base text-red-200"
              role="alert"
            >
              <span>{error}</span>
              {lastFailedMessage && !loading && (
                <button
                  type="button"
                  onClick={() => sendMessage(undefined, lastFailedMessage)}
                  className="rounded-lg border border-red-300/30 bg-red-400/15 px-3.5 py-1.5 text-sm font-medium text-red-100 transition hover:bg-red-400/25"
                >
                  Reintentar
                </button>
              )}
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2.5 border-t border-white/10 bg-slate-950/60 p-4"
          >
            <label htmlFor="tutor-message" className="sr-only">
              Escribe tu pregunta
            </label>

            <input
              id="tutor-message"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={1000}
              placeholder="Pregunta algo sobre la gravedad, masas o distancia..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-900/90 px-4 py-3.5 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15 disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3.5 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/15 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
            >
              {loading ? "Enviando…" : "Enviar"}
            </button>
          </form>
        </div>

        <p className="mt-3.5 text-sm text-slate-500">
          Las respuestas se generan mediante IA y pueden contener errores.
          Contrasta los resultados físicos con las fórmulas y unidades.
        </p>
      </div>
    </section>
  );
}
