import { NextResponse } from "next/server";
import { Timestamp } from "@google-cloud/firestore";
import { COLECCION_CARTAS, getFirestoreClient } from "@/lib/firestore";
import type { RespuestaSanta } from "@/lib/santa";

export const dynamic = "force-dynamic";

export interface CartaRecienteItem {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: RespuestaSanta;
  createdAt: string;
}

export async function GET() {
  try {
    const db = getFirestoreClient();
    const snapshot = await db
      .collection(COLECCION_CARTAS)
      .orderBy("createdAt", "desc")
      .limit(20)
      .select("nombre", "ciudad", "respuesta", "createdAt")
      .get();

    const cartas: CartaRecienteItem[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      const createdAtRaw = data.createdAt;
      const createdAt =
        createdAtRaw instanceof Timestamp
          ? createdAtRaw.toDate().toISOString()
          : typeof createdAtRaw === "string"
            ? createdAtRaw
            : new Date().toISOString();

      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: data.respuesta as RespuestaSanta,
        createdAt,
      };
    });

    return NextResponse.json({ cartas }, { status: 200 });
  } catch (error) {
    console.error("Error consultando cartas recientes en Firestore:", error);
    return NextResponse.json(
      { error: "No se pudieron cargar las cartas recientes." },
      { status: 500 }
    );
  }
}
