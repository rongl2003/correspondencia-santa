# Especificación Técnica — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web navideña full-stack donde las personas pueden escribir una carta dirigida a Santa Claus indicando su nombre, ciudad y mensaje, y recibir de inmediato una respuesta personalizada en formato de postal del Polo Norte. Además, permite consultar las cartas enviadas recientemente en un buzón compartido.

---

## 2. Stack técnico

- **Framework:** Next.js 15 (`App Router`, `output: "standalone"`)
- **Lenguaje:** TypeScript (`strict: true`)
- **UI y Estilos:** React 19, Tailwind CSS v4 (`@tailwindcss/postcss`), `lucide-react` y fuentes de Google (`Fraunces` y `Plus Jakarta Sans`)
- **Backend / API:** Route Handlers de Next.js (`src/app/api/carta/route.ts`)
- **Contenedorización y Despliegue:** Docker multi-etapa (`node:20-alpine`) preparado para Google Cloud Run en `0.0.0.0:8080`

---

## 3. Funcionalidades

### Formulario de envío (`src/app/page.tsx`)
- Diseño responsivo en dos paneles (columna izquierda para redactar, columna derecha para el buzón).
- Tres campos obligatorios:
  - **Tu nombre** (máximo 80 caracteres en interfaz, placeholder: *"Ej. Ana, Carlos, Sofía"*)
  - **Tu ciudad** (máximo 80 caracteres en interfaz, placeholder: *"Ej. Lima, Bogotá, Ciudad de México"*)
  - **Tu carta para Santa** (máximo 500 caracteres con contador en tiempo real)
- **Chips de sugerencias rápidas:** cuatro botones (*"Paz y salud"*, *"Saludar a Rodolfo"*, *"Buen comportamiento"*, *"Desear nieve"*) que rellenan o complementan el texto de la carta respetando el límite de 500 caracteres.
- Validación tanto en cliente como en servidor (ningún campo vacío y límite máximo de 500 caracteres).
- Botón **"Enviar carta al Polo Norte"** con estado de carga mientras se procesa la solicitud.

### Postal de Santa (`src/app/page.tsx` y `src/lib/santa.ts`)
- Pestaña **"Postal de Santa"** en el panel derecho.
- Estado inicial que invita a redactar una carta.
- Estado de carga con animación y el mensaje *"Los elfos están entregando tu carta..."*.
- Presentación de la respuesta en formato de postal navideña: borde estilo correo aéreo, matasellos del Polo Norte con fecha y hora, destinatario (`nombre` y `ciudad`), asunto, mensaje cálido y firma de Santa Claus.

### Cartas recientes (`src/app/page.tsx`, `src/app/api/carta/route.ts` y `src/lib/store.ts`)
- Pestaña **"Cartas recientes"** con contador de cartas registradas.
- Consulta `GET /api/carta` al cargar la página y ofrece un botón **"Actualizar"**.
- Muestra cada carta con el nombre del remitente, ciudad, fecha/hora, extracto del mensaje y un botón **"Ver postal"** para abrir su respuesta en la pestaña *"Postal de Santa"*.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── .dockerignore              # Excluye node_modules, .next, .git y .env* del contexto Docker
├── .gcloudignore              # Excluye node_modules, .next, .git y .env* al desplegar en Cloud Run
├── .gitignore                 # Reglas estándar de Next.js incluyendo .env*
├── Dockerfile                 # Imagen multi-etapa (deps -> builder -> runner en puerto 8080)
├── SPEC.md                    # Documentación técnica de la aplicación
├── next.config.ts             # Configuración de Next.js con output: "standalone"
├── package.json               # Dependencias y scripts (dev, build, start, lint)
├── postcss.config.mjs         # Configuración de PostCSS para Tailwind CSS v4
├── tsconfig.json              # Configuración de TypeScript
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts   # Endpoints GET y POST /api/carta
    │   ├── globals.css        # Estilos globales y patrón postal navideño
    │   ├── layout.tsx         # Layout raíz, metadatos y carga de fuentes
    │   └── page.tsx           # Interfaz principal en dos paneles
    └── lib/
        ├── santa.ts           # Tipos, constante MAX_CARTA_CARACTERES y generarRespuesta()
        └── store.ts           # Almacén en memoria del servidor (límite de 50 cartas)
```

---

## 5. Cómo correr en local

Requiere Node.js (v20 o superior recomendado) y npm.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

La aplicación quedará disponible en `http://localhost:3000`.

Para probar la compilación de producción en local:

```bash
npm run build
npm run start
```

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts` y un `Dockerfile` multi-etapa configurado para escuchar en `0.0.0.0` y el puerto `8080`.

### Despliegue directo desde el código fuente

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --port 8080 \
  --allow-unauthenticated
```

*(Si se solicita región, elegir la deseada o añadir `--region <REGION>`.)*

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA (`src/lib/santa.ts`):** La función `generarRespuesta({ nombre, ciudad, carta })` selecciona entre 5 plantillas en español que agradecen la carta, incorporan el nombre y la ciudad del remitente y mencionan a los elfos, a Rodolfo o al trineo. El endpoint `POST /api/carta` utiliza `await generarRespuesta(...)` para que pueda reemplazarse por una llamada asíncrona a un modelo de IA sin modificar la interfaz de la API.
- **Almacenamiento en memoria (`src/lib/store.ts`):** Las cartas se guardan en una lista en memoria del servidor respaldada por `globalThis` (con un tope de 50 cartas recientes) para mantener la aplicación simple, rápida y sin dependencias de base de datos en esta primera versión.
- **Modo `standalone` y contenedor no-root:** Se habilitó `output: "standalone"` para reducir el tamaño de la imagen Docker final y ejecutar Next.js con el usuario sin privilegios `nextjs` en Cloud Run.

---

## 8. Pendientes

- **Conectar un modelo de IA para las respuestas:** Reemplazar la lógica de plantillas en `generarRespuesta` (`src/lib/santa.ts`) por una integración con un LLM (por ejemplo, Gemini) manteniendo el tono navideño, el idioma español y el formato de `RespuestaSanta`.
- **Persistencia permanente de cartas:** Sustituir el almacén en memoria (`src/lib/store.ts`) por una base de datos persistente (como Cloud Firestore o Cloud SQL / PostgreSQL) para conservar el historial entre reinicios o múltiples instancias en Cloud Run.
- **Moderación y seguridad adicional:** Añadir sanitización/moderación de contenido si se conecta a IA y límites de tasa (*rate limiting*) en `POST /api/carta` para entornos públicos.
