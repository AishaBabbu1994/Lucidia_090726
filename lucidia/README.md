# 🔦 Lucidia — Convierte lo complejo en claro

Lucidia es una app web que transforma textos densos, académicos, técnicos o
médicos en explicaciones claras, adaptadas al nivel del lector (niño,
adolescente, adulto sin conocimientos previos, estudiante de otra área o
experto), con el tono y la extensión que elijas. Funciona en español e
inglés, tanto en la interfaz como en el resultado generado.

La estética está inspirada en un faro abriéndose paso entre la niebla:
mientras la IA "piensa", el haz de luz barre la pantalla como metáfora de
convertir lo confuso en algo visible.

## ✨ Funcionalidad

1. Pegas o escribes el texto/tema que quieres simplificar.
2. Eliges: nivel del lector, tono, extensión e idioma de la respuesta.
3. Pulsas **"Encender el faro"**.
4. Lucidia llama a la API de Groq y te devuelve:
   - Un título breve
   - La explicación simplificada
   - Una analogía que ayuda a entenderlo
   - De 2 a 5 términos clave definidos de forma sencilla
   - El nivel de lectura estimado del resultado
   - Un resumen en una sola frase
5. Puedes copiar el resultado, descargarlo como `.txt`, o consultarlo después
   desde el **historial** (guardado en tu navegador).

## 🔑 Cómo obtener tu clave de Groq

Esta app usa el modo **"clave por usuario"**: cada persona pega su propia
clave de Groq en la barra de la interfaz. La clave:

- Se guarda **solo en tu navegador** (`localStorage`), nunca en un servidor.
- Se reenvía únicamente a Groq en el momento de generar cada explicación.

Pasos para conseguirla:

1. Ve a [console.groq.com](https://console.groq.com/keys) y crea una cuenta
   gratuita (o inicia sesión).
2. En el panel, entra en **API Keys** → **Create API Key**.
3. Copia la clave (empieza por `gsk_...`). **Guárdala bien, solo se muestra
   una vez.**
4. Pégala en la barra "Tu clave de Groq" dentro de Lucidia y pulsa "Guardar
   en este navegador".

Groq ofrece un nivel gratuito con límites de uso generosos, suficiente para
probar y usar la app de forma personal.

## 🖥️ Cómo correrlo en local

Necesitas [Node.js](https://nodejs.org/) 18 o superior.

```bash
# 1. Instala las dependencias
npm install

# 2. Levanta el servidor de desarrollo
npm run dev

# 3. Abre http://localhost:3000 en tu navegador
```

No necesitas crear ningún archivo `.env` para correrlo en local: la clave de
Groq se introduce directamente en la interfaz. El archivo `.env.example`
solo documenta cómo cambiarías a un modo de "clave única del servidor" si
en el futuro lo necesitas.

## 🚀 Cómo desplegarlo en Vercel

**Opción A — Desde la web de Vercel (más sencilla):**

1. Sube este proyecto a un repositorio de GitHub (puedes crear uno nuevo y
   subir esta carpeta con `git init`, `git add .`, `git commit`, y
   `git push`).
2. Entra en [vercel.com](https://vercel.com), pulsa **Add New → Project**.
3. Selecciona el repositorio.
4. Vercel detecta automáticamente que es un proyecto Next.js. No necesitas
   configurar ninguna variable de entorno (con el modo actual de "clave por
   usuario").
5. Pulsa **Deploy**. En un par de minutos tendrás tu URL pública.

**Opción B — Desde la terminal con Vercel CLI:**

```bash
npm install -g vercel
vercel login
vercel --prod
```

Sigue las instrucciones en pantalla (acepta las opciones por defecto para un
proyecto Next.js).

## 🔄 Cambiar al modo "una sola clave para todos"

Si en vez de compartir la app públicamente quieres usarla tú solo (o tu
equipo) con una única clave de Groq configurada en el servidor:

1. En Vercel, ve a **Settings → Environment Variables** y añade
   `GROQ_API_KEY` con tu clave.
2. En `app/api/simplify/route.ts`, cambia la línea que lee `apiKey` del
   cuerpo de la petición por `process.env.GROQ_API_KEY`.
3. Quita el componente `<ApiKeyBar />` de `app/page.tsx` (o dejarlo oculto),
   ya que ya no haría falta que cada usuario pegue su clave.

## 🧱 Stack técnico

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** para los estilos
- **API Route de Next.js** (`/api/simplify`) como proxy hacia la API de Groq
  (modelo `llama-3.3-70b-versatile`, respuesta en JSON estructurado)
- Sin base de datos: el historial y la clave viven en `localStorage` del
  navegador del usuario.

## 📂 Estructura del proyecto

```
lucidia/
├── app/
│   ├── api/simplify/route.ts   # Proxy hacia la API de Groq
│   ├── layout.tsx               # Layout raíz + tipografías
│   ├── page.tsx                 # Página principal (formulario + resultado)
│   └── globals.css              # Estilos globales (niebla, grano, etc.)
├── components/
│   ├── ApiKeyBar.tsx
│   ├── Beacon.tsx                # Animación del haz de luz
│   ├── HistoryPanel.tsx
│   └── ResultPanel.tsx
├── lib/
│   ├── i18n.ts                   # Diccionario bilingüe ES/EN
│   └── types.ts
├── .env.example
├── package.json
└── README.md
```

---

Hecho con Next.js + Tailwind. Ninguna parte de este proyecto reutiliza
nombre, logo, textos o código de la página de referencia; es una
implementación propia con el mismo tipo de funcionalidad.
