export const NIVELES_ESPIRITU = ["Alto", "Medio", "Bajo"] as const;
export type NivelEspiritu = (typeof NIVELES_ESPIRITU)[number];

export interface CartaInput {
  nombre: string;
  ciudad: string;
  espirituNavideno?: NivelEspiritu;
  carta: string;
}

export interface RespuestaSanta {
  asunto: string;
  mensaje: string;
  firma: string;
  sello: string;
}

export interface CartaGuardada {
  id: string;
  nombre: string;
  ciudad: string;
  espirituNavideno?: NivelEspiritu;
  carta: string;
  respuesta: RespuestaSanta;
  creadaEn: string;
}

export const MAX_CARTA_CARACTERES = 500;

type PlantillaSanta = (input: CartaInput) => RespuestaSanta;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad }) => ({
    asunto: `Postal desde el Polo Norte para ${nombre}`,
    mensaje:
      `¡Jo, jo, jo! Querido/a ${nombre}, muchas gracias por tu hermosa carta enviada desde ${ciudad}. ` +
      `Acabo de leerla junto a la chimenea mientras los elfos terminan de envolver los últimos paquetes en el taller.\n\n` +
      `Rodolfo ya está practicando su vuelo nocturno y su nariz brilla más que nunca para iluminar el camino hacia ${ciudad}. ` +
      `Guarda mucha ilusión en tu corazón y comparte alegría con quienes te rodean.`,
    firma: "Con todo mi cariño navideño, Santa Claus",
    sello: "Taller Central · Polo Norte",
  }),
  ({ nombre, ciudad }) => ({
    asunto: `Saludos mágicos para ${nombre} en ${ciudad}`,
    mensaje:
      `Querido/a ${nombre}, ¡qué alegría recibir noticias tuyas desde ${ciudad}! ` +
      `Agradezco de corazón cada palabra de tu carta; los elfos encargados del correo la colocaron en mi mesa principal apenas llegó.\n\n` +
      `Estamos preparando el trineo con mucho esmero, revisando cada cascabel y dejando listas las riendas para que Rodolfo guíe nuestro viaje por los cielos de ${ciudad}. ` +
      `Nunca dejes de creer en la magia de estas fechas.`,
    firma: "Tu amigo del Polo Norte, Santa Claus",
    sello: "Correo Aéreo del Trineo",
  }),
  ({ nombre, ciudad }) => ({
    asunto: `Respuesta oficial de Santa para ${nombre}`,
    mensaje:
      `¡Hola, ${nombre}! Desde las tierras nevadas del Polo Norte te doy las gracias por escribirme desde ${ciudad}. ` +
      `Tu carta nos llenó de sonrisas a mí y a todos los elfos mientras tomábamos chocolate caliente tras una larga jornada.\n\n` +
      `Ya anoté tu ciudad en nuestro mapa estelar. El trineo está casi listo y Rodolfo promete hacer una parada especial sobre ${ciudad} bajo la luz de las estrellas.`,
    firma: "Con afecto invernal, Santa Claus",
    sello: "Oficina Postal de Navidad",
  }),
  ({ nombre, ciudad }) => ({
    asunto: `Un abrazo navideño hasta ${ciudad}`,
    mensaje:
      `Querido/a ${nombre}, gracias por tomarte el tiempo de enviarme tu carta desde ${ciudad}. ` +
      `Me encantó leerla; los elfos músicos incluso compusieron una pequeña melodía mientras la guardábamos en el gran libro de deseos.\n\n` +
      `Esta Nochebuena, cuando escuches un tintineo suave en el cielo de ${ciudad}, recuerda que el trineo va en camino y que Rodolfo ilumina la ruta con entusiasmo.`,
    firma: "Siempre tuyo, Santa Claus",
    sello: "Establo de Rodolfo · Polo Norte",
  }),
  ({ nombre, ciudad }) => ({
    asunto: `¡Tu carta llegó al Polo Norte, ${nombre}!`,
    mensaje:
      `¡Jo, jo, jo! Estimado/a ${nombre}, muchas gracias por tu carta desde ${ciudad}. ` +
      `A pesar de la tormenta de nieve, nuestros elfos mensajeros lograron traerla sano y salvo hasta la puerta de mi cabaña.\n\n` +
      `Estamos cargando el trineo con buenos deseos y mucha esperanza. Rodolfo y el resto de los renos ya están listos para sobrevolar ${ciudad} con mucha alegría.`,
    firma: "Con gratitud y magia, Santa Claus",
    sello: "Expreso Polar · Polo Norte",
  }),
];

/**
 * Genera una respuesta cálida y festiva de Santa sin usar IA.
 * Esta función está aislada intencionalmente para poder reemplazarse en el futuro
 * por una llamada a un modelo de IA manteniendo el mismo contrato.
 */
export function generarRespuesta(input: CartaInput): RespuestaSanta {
  const nombre = input.nombre.trim();
  const ciudad = input.ciudad.trim();
  const carta = input.carta.trim();

  // Selección variada basada en el contenido para dar respuestas distintas y coherentes
  const semilla = `${nombre}:${ciudad}:${carta}`.length + carta.charCodeAt(0);
  const indice = Math.abs(semilla) % PLANTILLAS_SANTA.length;

  return PLANTILLAS_SANTA[indice]({ nombre, ciudad, carta });
}
