import { FieldValue, Firestore } from "@google-cloud/firestore";

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-7aeldv";

export const COLECCION_CARTAS = "cartas";

const globalForFirestore = globalThis as typeof globalThis & {
  __firestoreClient?: Firestore;
};

/**
 * Cliente singleton de Cloud Firestore usando Application Default Credentials (ADC).
 * Uso exclusivo en el servidor.
 */
export function getFirestoreClient(): Firestore {
  if (!globalForFirestore.__firestoreClient) {
    globalForFirestore.__firestoreClient = new Firestore({
      projectId: PROJECT_ID,
    });
  }
  return globalForFirestore.__firestoreClient;
}

export { FieldValue };
