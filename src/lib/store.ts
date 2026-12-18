import { CartaGuardada } from "./santa";

const MAX_CARTAS_EN_MEMORIA = 50;

const globalStore = globalThis as typeof globalThis & {
  __cartasSanta?: CartaGuardada[];
};

function getLista(): CartaGuardada[] {
  if (!globalStore.__cartasSanta) {
    globalStore.__cartasSanta = [];
  }
  return globalStore.__cartasSanta;
}

export function guardarCarta(carta: CartaGuardada): CartaGuardada {
  const lista = getLista();
  lista.unshift(carta);
  if (lista.length > MAX_CARTAS_EN_MEMORIA) {
    lista.length = MAX_CARTAS_EN_MEMORIA;
  }
  return carta;
}

export function obtenerCartasRecientes(): CartaGuardada[] {
  return [...getLista()];
}
