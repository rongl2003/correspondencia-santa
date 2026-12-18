"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  Mail,
  Send,
  Sparkles,
  Snowflake,
  Stamp,
  Clock,
  MapPin,
  RefreshCw,
} from "lucide-react";
import type { RespuestaSanta } from "@/lib/santa";

interface PostalReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: RespuestaSanta;
  createdAt: string;
}

const MAX_CARACTERES = 500;

const COPOS_NIEVE = [
  { left: "2%", size: 7, duration: 9, delay: 0, opacity: 0.85 },
  { left: "5%", size: 5, duration: 12, delay: 2.1, opacity: 0.7 },
  { left: "8%", size: 9, duration: 10.5, delay: 4.3, opacity: 0.8 },
  { left: "11%", size: 6, duration: 13.5, delay: 1.2, opacity: 0.75 },
  { left: "14%", size: 8, duration: 9.5, delay: 5.8, opacity: 0.9 },
  { left: "17%", size: 5, duration: 14, delay: 3.1, opacity: 0.65 },
  { left: "20%", size: 10, duration: 11, delay: 0.6, opacity: 0.85 },
  { left: "23%", size: 6, duration: 12.5, delay: 6.4, opacity: 0.7 },
  { left: "26%", size: 8, duration: 8.5, delay: 2.7, opacity: 0.9 },
  { left: "29%", size: 5, duration: 13, delay: 7.2, opacity: 0.65 },
  { left: "32%", size: 7, duration: 10, delay: 1.9, opacity: 0.8 },
  { left: "35%", size: 9, duration: 11.5, delay: 4.8, opacity: 0.85 },
  { left: "38%", size: 6, duration: 14.5, delay: 0.4, opacity: 0.7 },
  { left: "41%", size: 8, duration: 9, delay: 5.2, opacity: 0.88 },
  { left: "44%", size: 5, duration: 12, delay: 3.6, opacity: 0.7 },
  { left: "47%", size: 9, duration: 10.5, delay: 6.9, opacity: 0.85 },
  { left: "50%", size: 6, duration: 13.5, delay: 2.3, opacity: 0.75 },
  { left: "53%", size: 10, duration: 9.5, delay: 4.1, opacity: 0.9 },
  { left: "56%", size: 5, duration: 15, delay: 1.1, opacity: 0.65 },
  { left: "59%", size: 8, duration: 11, delay: 5.5, opacity: 0.85 },
  { left: "62%", size: 6, duration: 12.5, delay: 0.9, opacity: 0.75 },
  { left: "65%", size: 9, duration: 8.8, delay: 3.8, opacity: 0.88 },
  { left: "68%", size: 5, duration: 14, delay: 6.1, opacity: 0.7 },
  { left: "71%", size: 7, duration: 10.2, delay: 2.4, opacity: 0.82 },
  { left: "74%", size: 10, duration: 11.8, delay: 4.6, opacity: 0.9 },
  { left: "77%", size: 6, duration: 13.2, delay: 1.5, opacity: 0.72 },
  { left: "80%", size: 8, duration: 9.2, delay: 5.9, opacity: 0.86 },
  { left: "83%", size: 5, duration: 14.5, delay: 3.3, opacity: 0.68 },
  { left: "86%", size: 9, duration: 10.8, delay: 0.7, opacity: 0.85 },
  { left: "89%", size: 6, duration: 12.2, delay: 6.7, opacity: 0.75 },
  { left: "92%", size: 8, duration: 9.6, delay: 2.9, opacity: 0.88 },
  { left: "95%", size: 6, duration: 13.8, delay: 4.4, opacity: 0.72 },
  { left: "98%", size: 9, duration: 11.2, delay: 1.7, opacity: 0.85 },
  { left: "15%", size: 7, duration: 8.2, delay: 7.5, opacity: 0.8 },
  { left: "48%", size: 8, duration: 8.6, delay: 8.1, opacity: 0.85 },
  { left: "76%", size: 7, duration: 8.9, delay: 7.8, opacity: 0.82 },
];

const FOCOS_GUIRNALDA = [
  { cx: 50, cy: 23, color: "#fde047", par: true },
  { cx: 110, cy: 26, color: "#4ade80", par: false },
  { cx: 170, cy: 19, color: "#fffbeb", par: true },
  { cx: 240, cy: 25, color: "#fb7185", par: false },
  { cx: 310, cy: 21, color: "#fde047", par: true },
  { cx: 380, cy: 26, color: "#4ade80", par: false },
  { cx: 450, cy: 19, color: "#fffbeb", par: true },
  { cx: 520, cy: 25, color: "#fb7185", par: false },
  { cx: 590, cy: 22, color: "#fde047", par: true },
  { cx: 660, cy: 26, color: "#4ade80", par: false },
  { cx: 730, cy: 19, color: "#fffbeb", par: true },
  { cx: 800, cy: 25, color: "#fb7185", par: false },
  { cx: 870, cy: 22, color: "#fde047", par: true },
  { cx: 940, cy: 26, color: "#4ade80", par: false },
  { cx: 1010, cy: 19, color: "#fffbeb", par: true },
  { cx: 1080, cy: 25, color: "#fb7185", par: false },
  { cx: 1150, cy: 22, color: "#fde047", par: true },
];

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "Paz y salud",
    texto:
      "Querido Santa, este año te pido mucha salud, unión y alegría para toda mi familia y amigos.",
  },
  {
    etiqueta: "Saludar a Rodolfo",
    texto:
      "¡Hola Santa! Quiero saber cómo están Rodolfo y los elfos preparando el trineo para esta Nochebuena.",
  },
  {
    etiqueta: "Buen comportamiento",
    texto:
      "Este año me esforcé mucho por ayudar en casa y ser amable con los demás. ¡Gracias por tu magia!",
  },
  {
    etiqueta: "Desear nieve",
    texto:
      "Ojalá esta Navidad llegue llena de luz, abrazos calentitos y un poquito de nieve mágica en mi ciudad.",
  },
];

type PestanaBuzon = "postal" | "recientes";

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [espirituNavideno, setEspirituNavideno] = useState("");
  const [carta, setCarta] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState<string | null>(null);

  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [postalActiva, setPostalActiva] = useState<PostalReciente | null>(null);

  const [cartasRecientes, setCartasRecientes] = useState<PostalReciente[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  const cargarCartasRecientes = useCallback(async () => {
    setCargandoRecientes(true);
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: PostalReciente[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silenciar fallo transitorio al cargar historial
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarCartasRecientes();
  }, [cargarCartasRecientes]);

  const aplicarSugerencia = (textoSugerencia: string) => {
    setErrorFormulario(null);
    setCarta((actual) => {
      const limpio = actual.trim();
      if (!limpio) return textoSugerencia.slice(0, MAX_CARACTERES);
      const combinado = `${limpio} ${textoSugerencia}`;
      return combinado.slice(0, MAX_CARACTERES);
    });
  };

  const manejarEnvio = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorFormulario(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !espirituNavideno || !cartaLimpia) {
      setErrorFormulario(
        "Por favor completa tu nombre, tu ciudad, tu nivel de espíritu navideño y tu carta para Santa."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARACTERES) {
      setErrorFormulario(
        `Tu carta no puede superar los ${MAX_CARACTERES} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          espirituNavideno,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        carta?: {
          id?: string;
          nombre?: string;
          ciudad?: string;
          respuesta?: RespuestaSanta;
          createdAt?: string;
          creadaEn?: string;
        };
        respuesta?: RespuestaSanta | string;
        error?: string;
      };

      if (!res.ok || (!data.carta && !data.respuesta)) {
        setErrorFormulario(
          data.error ?? "No pudimos enviar tu carta. Inténtalo de nuevo."
        );
        return;
      }

      const respuestaNormalizada: RespuestaSanta =
        typeof data.respuesta === "string"
          ? {
              asunto: `Postal desde el Polo Norte para ${nombreLimpio}`,
              mensaje: data.respuesta,
              firma: "Con todo mi cariño navideño, Santa Claus",
              sello: "Taller Central · Polo Norte",
            }
          : data.respuesta ?? data.carta!.respuesta!;

      const cartaRecibida: PostalReciente = {
        id: data.carta?.id ?? crypto.randomUUID(),
        nombre: data.carta?.nombre ?? nombreLimpio,
        ciudad: data.carta?.ciudad ?? ciudadLimpia,
        respuesta: respuestaNormalizada,
        createdAt:
          data.carta?.createdAt ??
          data.carta?.creadaEn ??
          new Date().toISOString(),
      };

      setPostalActiva(cartaRecibida);
      setCartasRecientes((previas) => [
        cartaRecibida,
        ...previas.filter((item) => item.id !== cartaRecibida.id),
      ]);
      setCarta("");
    } catch {
      setErrorFormulario(
        "Ocurrió un problema de conexión con el Polo Norte. Inténtalo de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  };

  const formatearFecha = (iso: string) => {
    try {
      return new Intl.DateTimeFormat("es-ES", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(iso));
    } catch {
      return "";
    }
  };

  const caracteresRestantes = MAX_CARACTERES - carta.length;

  return (
    <div className="relative min-h-screen text-[#241911]">
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 bg-[url('/images/machu-picchu.jpg')] bg-cover bg-center"
      />
      <div
        aria-hidden="true"
        className="papel-antiguo fixed inset-0 -z-10 backdrop-blur-[1px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-5 overflow-hidden"
      >
        {COPOS_NIEVE.map((copo, idx) => (
          <span
            key={idx}
            className="copo-nieve absolute -top-4 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]"
            style={{
              left: copo.left,
              width: `${copo.size}px`,
              height: `${copo.size}px`,
              opacity: copo.opacity,
              animationDuration: `${copo.duration}s`,
              animationDelay: `-${copo.delay}s`,
            }}
          />
        ))}
      </div>
      <header className="relative overflow-hidden border-b-2 border-[#b8860b]/60 bg-[#6d1313] text-[#fdf7e7] shadow-md">
        {/* Guirnaldas blancas y verdes con focos navideños */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 h-8 w-full sm:h-9"
        >
          <path
            d="M0,4 Q75,32 150,4 Q225,32 300,4 Q375,32 450,4 Q525,32 600,4 Q675,32 750,4 Q825,32 900,4 Q975,32 1050,4 Q1125,32 1200,4"
            fill="none"
            stroke="#14452b"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M0,6 Q75,34 150,6 Q225,34 300,6 Q375,34 450,6 Q525,34 600,6 Q675,34 750,6 Q825,34 900,6 Q975,34 1050,6 Q1125,34 1200,6"
            fill="none"
            stroke="#fdf7e7"
            strokeWidth="4.5"
            strokeDasharray="10 10"
            strokeLinecap="round"
          />
          {FOCOS_GUIRNALDA.map((foco, idx) => (
            <g key={idx} className={foco.par ? "foco-par" : "foco-impar"}>
              <circle cx={foco.cx} cy={foco.cy} r="5.5" fill={foco.color} />
              <circle
                cx={foco.cx}
                cy={foco.cy}
                r="9"
                fill={foco.color}
                opacity="0.28"
              />
            </g>
          ))}
        </svg>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-2 px-4 pt-9 pb-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#530d0d] ring-1 ring-[#d4af37]/60">
              <Snowflake className="h-6 w-6 text-[#f3d678]" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold tracking-tight text-[#fffaf0] sm:text-3xl">
                La Correspondencia de Santa
              </h1>
              <p className="text-sm text-[#f5e6c4]">
                Servicio Postal Mágico del Polo Norte · Respuesta directa en postal
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#d4af37]/50 bg-[#530d0d] px-3.5 py-1.5 text-xs font-medium text-[#f8e7b5] sm:self-auto">
            <Sparkles className="h-3.5 w-3.5 text-[#f3d678]" aria-hidden="true" />
            <span>Trineo listo para Navidad</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Panel Izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#c6ae7d] bg-[#fbf5e7]/92 p-6 shadow-md shadow-[#4a3416]/15 sm:p-7">
              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <h2
                    id="titulo-formulario"
                    className="font-serif text-xl font-bold text-[#6d1313] sm:text-2xl"
                  >
                    Escribe tu carta
                  </h2>
                  <p className="mt-1 text-sm text-[#524234]">
                    Cuéntale a Santa tus deseos y los elfos la llevarán al instante.
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Mail
                    className="h-6 w-6 shrink-0 text-[#14452b]"
                    aria-hidden="true"
                  />
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 shrink-0 rounded-sm ring-1 ring-[#c6ae7d]"
                    role="img"
                    aria-label="Bandera de Perú"
                  >
                    <rect x="0" y="0" width="8" height="24" fill="#D91023" />
                    <rect x="8" y="0" width="8" height="24" fill="#FFFFFF" />
                    <rect x="16" y="0" width="8" height="24" fill="#D91023" />
                  </svg>
                </div>
              </div>

              <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="nombre"
                    className="mb-1.5 block text-sm font-semibold text-[#241911]"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    maxLength={80}
                    value={nombre}
                    onChange={(e) => {
                      setNombre(e.target.value);
                      if (errorFormulario) setErrorFormulario(null);
                    }}
                    placeholder="Ej. Ana, Carlos, Sofía"
                    className="w-full rounded-xl border border-[#c9b386] bg-[#fffaf0] px-3.5 py-2.5 text-base text-[#241911] placeholder:text-[#7c6955] focus:border-[#6d1313] focus:outline-none focus:ring-2 focus:ring-[#b8860b]/35"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ciudad"
                    className="mb-1.5 block text-sm font-semibold text-[#241911]"
                  >
                    Tu ciudad
                  </label>
                  <input
                    id="ciudad"
                    name="ciudad"
                    type="text"
                    required
                    maxLength={80}
                    value={ciudad}
                    onChange={(e) => {
                      setCiudad(e.target.value);
                      if (errorFormulario) setErrorFormulario(null);
                    }}
                    placeholder="Ej. Lima, Bogotá, Ciudad de México"
                    className="w-full rounded-xl border border-[#c9b386] bg-[#fffaf0] px-3.5 py-2.5 text-base text-[#241911] placeholder:text-[#7c6955] focus:border-[#6d1313] focus:outline-none focus:ring-2 focus:ring-[#b8860b]/35"
                  />
                </div>

                <div>
                  <label
                    htmlFor="espirituNavideno"
                    className="mb-1.5 block text-sm font-semibold text-[#241911]"
                  >
                    Nivel de espíritu navideño
                  </label>
                  <select
                    id="espirituNavideno"
                    name="espirituNavideno"
                    required
                    value={espirituNavideno}
                    onChange={(e) => {
                      setEspirituNavideno(e.target.value);
                      if (errorFormulario) setErrorFormulario(null);
                    }}
                    className={`w-full rounded-xl border border-[#c9b386] bg-[#fffaf0] px-3.5 py-2.5 text-base focus:border-[#6d1313] focus:outline-none focus:ring-2 focus:ring-[#b8860b]/35 ${
                      espirituNavideno === ""
                        ? "text-[#7c6955]"
                        : "text-[#241911]"
                    }`}
                  >
                    <option value="" disabled>
                      Seleccionar...
                    </option>
                    <option value="Alto">Alto</option>
                    <option value="Medio">Medio</option>
                    <option value="Bajo">Bajo</option>
                  </select>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="carta"
                      className="block text-sm font-semibold text-[#241911]"
                    >
                      Tu carta para Santa
                    </label>
                    <span
                      className={`text-xs font-medium ${
                        caracteresRestantes <= 40
                          ? "text-[#6d1313]"
                          : "text-[#524234]"
                      }`}
                    >
                      {carta.length}/{MAX_CARACTERES}
                    </span>
                  </div>
                  <textarea
                    id="carta"
                    name="carta"
                    required
                    rows={5}
                    maxLength={MAX_CARACTERES}
                    value={carta}
                    onChange={(e) => {
                      setCarta(e.target.value);
                      if (errorFormulario) setErrorFormulario(null);
                    }}
                    placeholder="Querido Santa, este año me gustaría contarte..."
                    className="w-full resize-y rounded-xl border border-[#c9b386] bg-[#fffaf0] px-3.5 py-2.5 text-base leading-relaxed text-[#241911] placeholder:text-[#7c6955] focus:border-[#6d1313] focus:outline-none focus:ring-2 focus:ring-[#b8860b]/35"
                  />
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6e4c04]">
                    Sugerencias rápidas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                      <button
                        key={sugerencia.etiqueta}
                        type="button"
                        onClick={() => aplicarSugerencia(sugerencia.texto)}
                        className="rounded-full border border-[#14452b]/30 bg-[#e9f1ea] px-3 py-1.5 text-xs font-medium text-[#14452b] transition hover:bg-[#dce9de] focus:outline-none focus:ring-2 focus:ring-[#14452b]/35"
                      >
                        + {sugerencia.etiqueta}
                      </button>
                    ))}
                  </div>
                </div>

                {errorFormulario && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#6d1313]/35 bg-[#faeaea] px-3.5 py-2.5 text-sm font-medium text-[#530d0d]"
                  >
                    {errorFormulario}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={enviando}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#b8860b]/50 bg-[#6d1313] px-5 py-3 text-base font-semibold text-[#fffaf0] shadow-sm transition hover:bg-[#530d0d] focus:outline-none focus:ring-2 focus:ring-[#b8860b] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Send className="h-4 w-4 text-[#f3d678]" aria-hidden="true" />
                  <span>
                    {enviando
                      ? "Enviando al Polo Norte..."
                      : "Enviar carta al Polo Norte"}
                  </span>
                </button>
              </form>
            </div>
          </section>

          {/* Panel Derecho: Buzón Postal Navideño */}
          <section
            aria-labelledby="titulo-buzon"
            className="lg:col-span-7"
          >
            <div className="flex h-full flex-col rounded-2xl border border-[#c6ae7d] bg-[#fbf5e7]/92 shadow-md shadow-[#4a3416]/15">
              {/* Cabecera del Buzón y Pestañas */}
              <div className="flex flex-col gap-3 border-b border-[#d5c199] px-6 pt-5 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <h2
                  id="titulo-buzon"
                  className="font-serif text-xl font-bold text-[#14452b] sm:text-2xl"
                >
                  Buzón Postal Navideño
                </h2>

                <div
                  role="tablist"
                  aria-label="Vistas del buzón"
                  className="inline-flex rounded-xl border border-[#d5c199] bg-[#efe3c8] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={pestanaActiva === "postal"}
                    onClick={() => setPestanaActiva("postal")}
                    className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                      pestanaActiva === "postal"
                        ? "bg-[#6d1313] text-[#fffaf0] shadow-xs"
                        : "text-[#3a2c1e] hover:text-[#241911]"
                    }`}
                  >
                    Postal de Santa
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={pestanaActiva === "recientes"}
                    onClick={() => setPestanaActiva("recientes")}
                    className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                      pestanaActiva === "recientes"
                        ? "bg-[#14452b] text-[#fffaf0] shadow-xs"
                        : "text-[#3a2c1e] hover:text-[#241911]"
                    }`}
                  >
                    <span>Cartas recientes</span>
                    {cartasRecientes.length > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-xs ${
                          pestanaActiva === "recientes"
                            ? "bg-[#fffaf0]/20 text-[#fffaf0]"
                            : "bg-[#dcc9a3] text-[#241911]"
                        }`}
                      >
                        {cartasRecientes.length}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Contenido del Buzón */}
              <div className="flex-1 p-6">
                {pestanaActiva === "postal" ? (
                  enviando ? (
                    <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-[#b8860b]/55 bg-[#f7edd6] p-8 text-center">
                      <div className="mb-4 flex h-14 w-14 animate-bounce items-center justify-center rounded-full bg-[#6d1313]/12 text-[#6d1313]">
                        <Snowflake
                          className="h-7 w-7 animate-spin"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-serif text-lg font-semibold text-[#6d1313]">
                        Los elfos están entregando tu carta...
                      </p>
                      <p className="mt-1.5 text-sm text-[#524234]">
                        Rodolfo está iluminando la ruta hacia el taller de Santa.
                      </p>
                    </div>
                  ) : postalActiva ? (
                    <article className="overflow-hidden rounded-xl border border-[#bfa572] bg-[#fffaf0] shadow-sm">
                      <div className="postal-borde h-2.5 w-full" />

                      <div className="p-5 sm:p-7">
                        <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-[#decba6] pb-4">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#8a6208]">
                              Correo Aéreo · Polo Norte
                            </p>
                            <h3 className="mt-1 font-serif text-xl font-bold text-[#241911] sm:text-2xl">
                              {postalActiva.respuesta.asunto}
                            </h3>
                          </div>

                          <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-[#6d1313]/60 bg-[#f9ece8] px-3 py-2 text-right">
                            <Stamp
                              className="h-5 w-5 text-[#6d1313]"
                              aria-hidden="true"
                            />
                            <div className="text-xs leading-tight">
                              <p className="font-bold text-[#6d1313]">
                                {postalActiva.respuesta.sello}
                              </p>
                              <p className="text-[#524234]">
                                {formatearFecha(postalActiva.createdAt)}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mb-5 rounded-lg border border-[#d9c498] bg-[#f6ebd3] px-4 py-2.5 text-sm text-[#3a2c1e]">
                          <span className="font-semibold text-[#241911]">
                            Para:
                          </span>{" "}
                          {postalActiva.nombre} ·{" "}
                          <span className="font-semibold text-[#14452b]">
                            {postalActiva.ciudad}
                          </span>
                        </div>

                        <p className="whitespace-pre-line text-base leading-relaxed text-[#241911]">
                          {postalActiva.respuesta.mensaje}
                        </p>

                        <div className="mt-6 border-t border-[#decba6] pt-4">
                          <p className="font-serif text-lg font-semibold italic text-[#6d1313]">
                            {postalActiva.respuesta.firma}
                          </p>
                        </div>
                      </div>

                      <div className="postal-borde h-2.5 w-full" />
                    </article>
                  ) : (
                    <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-[#b8860b]/55 bg-[#f7edd6] p-8 text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#14452b]/12 text-[#14452b]">
                        <Mail className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#241911]">
                        Tu buzón está esperando tu carta
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#524234]">
                        Completa el formulario de la izquierda y presiona{" "}
                        <strong className="text-[#6d1313]">
                          &ldquo;Enviar carta al Polo Norte&rdquo;
                        </strong>{" "}
                        para recibir aquí mismo la postal de respuesta de Santa.
                      </p>
                    </div>
                  )
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-[#524234]">
                        Últimas cartas enviadas al taller del Polo Norte.
                      </p>
                      <button
                        type="button"
                        onClick={() => void cargarCartasRecientes()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#c6ae7d] bg-[#fffaf0] px-2.5 py-1.5 text-xs font-semibold text-[#3a2c1e] transition hover:bg-[#f4e8cd]"
                      >
                        <RefreshCw
                          className={`h-3.5 w-3.5 text-[#14452b] ${
                            cargandoRecientes ? "animate-spin" : ""
                          }`}
                          aria-hidden="true"
                        />
                        <span>Actualizar</span>
                      </button>
                    </div>

                    {cargandoRecientes && cartasRecientes.length === 0 ? (
                      <div className="flex min-h-[260px] items-center justify-center text-sm text-[#524234]">
                        Cargando cartas recientes...
                      </div>
                    ) : cartasRecientes.length === 0 ? (
                      <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-[#b8860b]/55 bg-[#f7edd6] p-8 text-center">
                        <p className="font-serif text-lg font-semibold text-[#241911]">
                          Aún no hay cartas recientes
                        </p>
                        <p className="mt-1 text-sm text-[#524234]">
                          ¡Sé la primera persona en escribirle a Santa hoy!
                        </p>
                      </div>
                    ) : (
                      <ul className="space-y-3">
                        {cartasRecientes.map((item) => (
                          <li
                            key={item.id}
                            className="rounded-xl border border-[#cfb88a] bg-[#fffaf0] p-4 transition hover:border-[#b8860b]"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <p className="font-semibold text-[#241911]">
                                  {item.nombre}
                                </p>
                                <p className="mt-0.5 flex items-center gap-1 text-xs text-[#524234]">
                                  <MapPin
                                    className="h-3.5 w-3.5 text-[#14452b]"
                                    aria-hidden="true"
                                  />
                                  <span>{item.ciudad}</span>
                                  <span aria-hidden="true">·</span>
                                  <Clock
                                    className="h-3.5 w-3.5 text-[#8a6208]"
                                    aria-hidden="true"
                                  />
                                  <span>{formatearFecha(item.createdAt)}</span>
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  setPostalActiva(item);
                                  setPestanaActiva("postal");
                                }}
                                className="rounded-lg border border-[#b8860b]/50 bg-[#f6e8c3] px-3 py-1.5 text-xs font-semibold text-[#5a3e02] transition hover:bg-[#edd9a5]"
                              >
                                Ver postal
                              </button>
                            </div>

                            <p className="mt-2.5 line-clamp-2 text-sm text-[#3a2c1e]">
                              &ldquo;{item.respuesta?.mensaje}&rdquo;
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
