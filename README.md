# Mentor Club

**El conocimiento transforma ideas.**

Plataforma educativa de mentoría virtual con inteligencia artificial, desarrollada por Junot Eduardo Quiroz Castillo como Proyecto Integrador del Módulo 3 del Bootcamp Full Stack Web Development de Henry (2026).

## Aplicación desplegada

Mentor Club se encuentra disponible en producción
mediante Vercel.

[Acceder a Mentor Club](https://mentor-club-nu.vercel.app)

## Objetivo

Acercar el conocimiento, la innovación y el pensamiento empresarial a estudiantes, profesionales y emprendedores mediante conversaciones con mentores virtuales especializados. El proyecto es un MVP académico, no un servicio profesional de asesoría.

## Mentores virtuales

| Mentor | Especialidad | Organizaciones de referencia |
| --- | --- | --- |
| Elon Musk | Innovación, tecnología, negocios y pensamiento de primeros principios | Tesla, SpaceX, Neuralink y The Boring Company |
| Tony Stark | Ingeniería, creatividad, prototipado e inteligencia artificial | Stark Industries (ficticia) |
| Bruce Wayne | Estrategia, liderazgo, filantropía, donativos, sostenibilidad de ONG e impacto social | Wayne Enterprises y Wayne Foundation (ficticias) |

## Funcionalidades

- Dashboard con tarjetas de mentores generadas dinámicamente.
- Navegación SPA mediante History API.
- Perfiles, fotografías, especialidades, saludos y preguntas sugeridas personalizados.
- Chat integrado con Google Gemini mediante una función serverless.
- Personalidades de IA seleccionadas y validadas en el backend mediante `mentorId`.
- Historial conversacional independiente por mentor mediante `Map` y arreglos de mensajes; se conserva en memoria durante la sesión, no en una base de datos.
- Envío del historial completo de cada mentor a Gemini dentro de los límites de tamaño y validación establecidos por el backend.
- Indicador de análisis, manejo de errores y desplazamiento interno de mensajes.
- Campo multilínea: Enter para enviar y Shift + Enter para insertar saltos de línea.
- Diseño responsive con navegación adaptable para teléfonos, tablets y escritorio.
- Panel bursátil de visualización condicional; consulta de datos y gráfica aún pendientes.
- Sección Somos con información del proyecto y uso responsable de IA.
- Pruebas automatizadas con Vitest y mocking de llamadas externas.

## Tecnologías

HTML5, CSS3, JavaScript (ES Modules), History API, DOM, Fetch API, Node.js, npm, Google Gemini API, Vercel Serverless Functions, Vitest, Git y GitHub.

## Estructura del proyecto

```text
mentor-club/
├── api/
│   └── functions.js       # Función serverless de IA
├── assets/
│   └── images/            # Logotipo, mentores y empresas
├── src/
│   ├── index.html         # Estructura HTML de la SPA
│   ├── styles.css         # Estilos y diseño responsive
│   ├── app.js             # Inicialización y navegación
│   ├── dashboard.js       # Tarjetas dinámicas
│   ├── mentors.js         # Catálogo de mentores
│   ├── profile.js         # Perfil dinámico
│   ├── chat.js            # Interfaz de conversación y peticiones
│   ├── history.js         # Historial por mentor
│   └── utils.js           # Archivo reservado para utilidades
├── tests/
│   ├── app.test.js        # Backend
│   ├── history.test.js    # Historial conversacional
│   ├── mentors.test.js    # Catálogo de mentores
│   └── memory-api.test.js # Historial enviado a Gemini y validación de límites
├── .env.example           # Plantilla de configuración
├── .gitignore
├── package.json
├── package-lock.json
├── vercel.json            # Configuración de despliegue y rutas SPA
└── README.md
```

## Instalación y ejecución local

Requisitos: Node.js y npm (utilizar una versión compatible con las dependencias instaladas), Git, acceso a Vercel para el entorno de desarrollo y una API Key de Google Gemini.

```bash
git clone https://github.com/JunotQuiroz/mentor-club.git
cd mentor-club
npm ci
```

Si el repositorio es privado, se necesita acceso autorizado.

Copia la plantilla de variables de entorno, si aún no existe un archivo `.env`:

```bash
cp .env.example .env
```

Configura los valores reales en `.env` localmente:

```dotenv
GEMINI_API_KEY=tu_clave_de_gemini
GEMINI_MODEL=tu_modelo_configurado
```

No publiques `.env` ni claves reales en GitHub. Conserva únicamente valores de ejemplo en `.env.example`.

Ejecuta el entorno local con la CLI de Vercel instalada en el proyecto:

```bash
npx vercel dev
```

Si la CLI solicita vincular el proyecto, sigue las indicaciones de tu cuenta de Vercel. Abre la dirección local que imprima la terminal; en el entorno de desarrollo utilizado, la entrada ha sido `http://localhost:3000/src/index.html`.

## Arquitectura y flujo de datos

```mermaid
flowchart TD
    A[Usuario] --> B[Frontend SPA]
    B --> C[Chat y mentorId]
    C --> D[Historial del mentor]
    D --> E[Petición POST /api/functions]
    E --> F[Validación y prompt del mentor]
    F --> G[Google Gemini API]
    G --> F
    F --> B
```

El frontend selecciona el mentor y envía el mensaje, el historial completo del mentor dentro de los límites permitidos y `mentorId`. El backend valida los datos, selecciona las instrucciones correspondientes y solicita la respuesta a Gemini. La clave de API permanece en el entorno del servidor.

### Memoria conversacional

- Historiales independientes para cada mentor virtual.
- Conservación del contexto durante la sesión activa.
- Envío del historial completo a Gemini, dentro de los límites establecidos por el backend.
- Validación del orden de los roles de usuario y modelo.
- Control del tamaño de las conversaciones.
- Rechazo de historiales incompletos o inválidos.
- Recuperación del historial al cambiar entre mentores.

## Pruebas automatizadas

Mentor Club utiliza Vitest como herramienta de pruebas
automatizadas y mocking para simular las respuestas
de la API de Gemini.

| Archivo | Pruebas |
|---|---:|
| mentors.test.js | 4 |
| history.test.js | 4 |
| app.test.js | 4 |
| memory-api.test.js | 5 |
| **Total** | **17** |

![Pruebas](docs/screenshots/pruebas.png)

### Ejecutar las pruebas

```bash
npm test
```

### Ejecutar en modo watch

```bash
npm run test:watch
```

### Resultados

- Archivos de pruebas aprobados: 4 de 4.
- Pruebas automatizadas aprobadas: 17 de 17.
- Pruebas fallidas: 0.

## Seguridad y limitaciones

- Las credenciales se manejan mediante variables de entorno del servidor.
- El backend valida el identificador del mentor, los mensajes y el historial recibido.
- La auditoría `npm audit --omit=dev` reportó cero vulnerabilidades conocidas en las dependencias de producción durante las pruebas del 11 de diciembre de 2026; la auditoría completa reportó avisos en dependencias de desarrollo vinculadas a la CLI de Vercel, pendientes de revisión. Esto no garantiza ausencia de vulnerabilidades.
- El historial en memoria se pierde al recargar la aplicación. No hay autenticación ni persistencia de conversaciones en esta versión.
- Las consultas se envían al servicio externo de IA; evita introducir datos sensibles o confidenciales.

## Despliegue

Mentor Club está desplegado en Vercel en el entorno de producción. El archivo `vercel.json` define el proceso de compilación, el directorio de salida y las reglas de reescritura necesarias para la navegación SPA.

### Procedimiento de despliegue

1. Instala las dependencias con `npm ci` y verifica las pruebas con `npm test`.
2. Inicia sesión en Vercel y vincula el proyecto desde su directorio raíz, si todavía no está vinculado.
3. En la configuración del proyecto en Vercel, registra `GEMINI_API_KEY` y `GEMINI_MODEL` como variables de entorno del servidor para Production y, si se utiliza, Preview. No incluyas credenciales reales en el repositorio.
4. Ejecuta el despliegue desde la raíz del proyecto:

```bash
npx vercel deploy --prod --logs
```

5. Comprueba que Vercel indique `Ready` y abra la URL pública asignada al proyecto.
6. Verifica la navegación entre `/home`, `/chat` y `/about`, la recarga directa de las rutas, los controles Atrás y Adelante, y la comunicación con Gemini a través de `/api/functions`.

Para revisar los cambios sin actualizar producción, se puede ejecutar `npx vercel deploy --logs` en un proyecto que ya tiene un despliegue de producción.

**URL pública:** [https://mentor-club-nu.vercel.app](https://mentor-club-nu.vercel.app)

## Capturas de pantalla

### Dashboard — Versión de escritorio

![Dashboard de Mentor Club](docs/screenshots/dashboard.png)

### Asesoría virtual — Elon Musk

![Chat con Elon Musk](docs/screenshots/elon.png)

### Asesoría virtual — Tony Stark

![Chat con Tony Stark](docs/screenshots/tony.png)

### Asesoría virtual — Bruce Wayne

![Chat con Bruce Wayne](docs/screenshots/bruce.png)

### Sección Somos — Versión de escritorio

![Sección Somos](docs/screenshots/about.png)

### Diseño responsive — Smartphone

La interfaz de Mentor Club se adapta a dispositivos móviles,
permitiendo acceder a los mentores virtuales y consultar
la información de la plataforma.

<p align="center">
  <img src="docs/screenshots/dashboard-responsive.png" alt="Dashboard responsive" width="320">
  <img src="docs/screenshots/about-responsive.png" alt="Sección Somos responsive" width="320">
</p>

## Registro del uso de inteligencia artificial en el desarrollo

Durante el desarrollo de Mentor Club se utilizó ChatGPT como herramienta de asistencia técnica y aprendizaje, además de Google Gemini como motor de inteligencia artificial de la aplicación.

| Etapa | Uso de IA durante el desarrollo | Verificación realizada |
| --- | --- | --- |
| Planeación y arquitectura | Organización del proyecto, división en módulos y explicación de conceptos. | Revisión de la estructura y seguimiento de avances mediante Git. |
| HTML, CSS y diseño responsive | Propuestas de código, ajustes de interfaz y explicación de Flexbox, media queries y dimensiones adaptables. | Revisión visual en distintas resoluciones. |
| JavaScript y navegación SPA | Asistencia en la implementación y explicación de eventos, History API, arreglos y funciones. | Pruebas funcionales de navegación y comprobaciones de sintaxis. |
| Integración con Gemini | Diseño de prompts por mentor, manejo asíncrono y configuración de la función serverless. | Conversaciones de prueba y revisión de las variables de entorno. |
| Memoria conversacional | Asistencia para implementar historiales independientes, enviar el contexto y validar roles y tamaño. | Pruebas de conversación y pruebas automatizadas. |
| Testing y seguridad | Propuestas de pruebas con Vitest, mocking, validación de peticiones y revisión de avisos de dependencias. | Ejecución de 17 pruebas automatizadas y revisión de auditoría npm. |
| Documentación y despliegue | Asistencia en la elaboración del README, configuración de Vercel y revisión contra los requisitos académicos. | Revisión del autor, respaldo en GitHub y despliegue en producción. |


## Estado y próximos pasos

- [x] Arquitectura SPA, catálogo y perfiles dinámicos.
- [x] Integración de Gemini y personalidades independientes.
- [x] Memoria conversacional por mentor.
- [x] Pruebas automatizadas y optimización responsive.
- [ ] Integración de la API bursátil.
- [x] Despliegue en producción mediante Vercel.
- [ ] Verificación final de la versión publicada tras los últimos cambios.
- [ ] Incorporación de capturas de pantalla de la aplicación.
- [ ] Revisión final de la rúbrica de Henry.

## Uso responsable de IA

Las personalidades son simulaciones educativas generadas por inteligencia artificial. Las respuestas no constituyen declaraciones reales de las personas o personajes representados, ni implican participación, autorización o respaldo de sus titulares. La IA puede cometer errores y no sustituye asesoramiento profesional. Los nombres, imágenes y marcas pertenecen a sus respectivos titulares; su inclusión académica no implica licencia para explotación comercial.

## Autor

Junot Quiroz · Henry Full Stack Web Development · Módulo 3 · 2026.

Proyecto académico. No se declara una licencia abierta para su redistribución.
