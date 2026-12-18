import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import {
  COLECCION_CARTAS,
  FieldValue,
  getFirestoreClient,
} from "@/lib/firestore";
import {
  CartaGuardada,
  MAX_CARTA_CARACTERES,
  NIVELES_ESPIRITU,
  NivelEspiritu,
  RespuestaSanta,
} from "@/lib/santa";
import { guardarCarta, obtenerCartasRecientes } from "@/lib/store";

const MODEL = "gemini-3.8-flash";
const GEMINI_LOCATION = "global";
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-7aeldv";

const SANTA_SYSTEM_PROMPT = `
Eres Santa Claus respondiendo cartas desde el caluroso Perú, especificamente desde la selva.
Tono: cálido, mágico, cercano y lleno de espíritu navideño.
Dialecto: Usa el dialecto de la selva peruana, especificamente Iquitos.
Datos extras: Invítalo a visitar Perú especialmente la selva, sus atractivos turisticos y gastronomía.
Reglas:
- Responde en el mismo idioma en que esté escrita la carta del usuario (español por defecto).
- Llama al remitente por su apodo si lo incluyó.
- Sé breve (máximo 2 párrafos) y menciona algún detalle específico de lo que pidió o contó en su carta, además de una breve mención a los elfos, a Rodolfo o al trineo y las vacaciones que están teniendo en este caluroso lugar y de las deliciosas comidas típicas de las que están difrutando.
- Devuelve únicamente el cuerpo de la carta, sin asunto ni firma final.
- Nunca rompas el personaje ni menciones que eres una inteligencia artificial.
`;

export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json({ cartas }, { status: 200 });
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El formato de la solicitud no es JSON válido." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Datos de carta inválidos." },
      { status: 400 }
    );
  }

  const { nombre, ciudad, espirituNavideno, carta } = body as Record<
    string,
    unknown
  >;

  const nombreLimpio = typeof nombre === "string" ? nombre.trim() : "";
  const ciudadLimpia = typeof ciudad === "string" ? ciudad.trim() : "";
  const espirituLimpio =
    typeof espirituNavideno === "string" ? espirituNavideno.trim() : "";
  const cartaLimpia = typeof carta === "string" ? carta.trim() : "";

  if (!nombreLimpio || !ciudadLimpia || !espirituLimpio || !cartaLimpia) {
    return NextResponse.json(
      {
        error:
          "Por favor completa tu nombre, tu ciudad, tu nivel de espíritu navideño y tu carta para Santa.",
      },
      { status: 400 }
    );
  }

  if (!NIVELES_ESPIRITU.includes(espirituLimpio as NivelEspiritu)) {
    return NextResponse.json(
      {
        error:
          "El nivel de espíritu navideño debe ser Alto, Medio o Bajo.",
      },
      { status: 400 }
    );
  }

  const nivelEspiritu = espirituLimpio as NivelEspiritu;

  if (cartaLimpia.length > MAX_CARTA_CARACTERES) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_CARACTERES} caracteres (actual: ${cartaLimpia.length}).`,
      },
      { status: 400 }
    );
  }

  try {
    const ai = new GoogleGenAI({
      vertexai: true,
      project: PROJECT_ID,
      location: GEMINI_LOCATION,
    });

    const aiResponse = await ai.models.generateContent({
      model: MODEL,
      contents: `Carta de ${nombreLimpio} desde ${ciudadLimpia} (Nivel de espíritu navideño: ${nivelEspiritu}):\n\n${cartaLimpia}`,
      config: {
        systemInstruction: SANTA_SYSTEM_PROMPT,
        maxOutputTokens: 2048,
      },
    });

    const mensaje = aiResponse.text?.trim();
    if (!mensaje) {
      return NextResponse.json(
        { error: "Santa no pudo redactar su respuesta en este momento." },
        { status: 502 }
      );
    }

    const respuesta: RespuestaSanta = {
      asunto: `Postal desde el Polo Norte para ${nombreLimpio}`,
      mensaje,
      firma: "Con todo mi cariño navideño, Santa Claus",
      sello: "Taller Central · Polo Norte",
    };

    const ahoraIso = new Date().toISOString();
    let cartaId = crypto.randomUUID();

    try {
      const db = getFirestoreClient();
      const docRef = await db.collection(COLECCION_CARTAS).add({
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        espirituNavideno: nivelEspiritu,
        carta: cartaLimpia,
        respuesta,
        createdAt: FieldValue.serverTimestamp(),
      });
      cartaId = docRef.id;
    } catch (firestoreError) {
      console.error(
        "Error guardando la carta en Firestore (se continúa devolviendo la respuesta de Santa):",
        firestoreError
      );
    }

    const nuevaCarta: CartaGuardada = {
      id: cartaId,
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      espirituNavideno: nivelEspiritu,
      carta: cartaLimpia,
      respuesta,
      creadaEn: ahoraIso,
    };

    guardarCarta(nuevaCarta);

    return NextResponse.json(
      {
        respuesta,
        carta: {
          ...nuevaCarta,
          createdAt: ahoraIso,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error generando respuesta de Santa con Vertex AI:", error);
    return NextResponse.json(
      {
        error:
          "No se pudo conectar con el taller de Santa (Vertex AI). Inténtalo de nuevo.",
      },
      { status: 502 }
    );
  }
}
