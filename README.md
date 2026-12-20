# Mentor Club

**El conocimiento transforma ideas.**

Plataforma educativa de mentoría virtual con inteligencia artificial, desarrollada por Junot Eduardo Quiroz Castillo como Proyecto Integrador del Módulo 3 del Bootcamp Full Stack Web Development de Henry (2026).


## Estado del proyecto

Mentor Club cuenta con una versión académica estable y un
entorno de desarrollo experimental para incorporar nuevas
funcionalidades y mejoras tecnológicas.

| Versión | Descripción | Estado |
| --- | --- | --- |
| v1.0.0 | Proyecto integrador del Módulo 3 de Henry | Aprobada y desplegada |
| v1.1.0 | Integración bursátil, servidor de desarrollo local y ampliación de pruebas automatizadas | Validada localmente, pendiente de publicación |

### Aplicación desplegada

La versión académica v1.0.0 se encuentra disponible
en producción mediante Vercel.

[Acceder a Mentor Club](https://mentor-club-nu.vercel.app)

### Entorno de desarrollo

Mentor Club Lab permite desarrollar, integrar y validar
nuevas funcionalidades sin afectar la versión estable
publicada en producción.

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
- Historial conversacional independiente por mentor mediante `Map` y arreglos de mensajes.
- Recuperación del historial al cambiar entre mentores durante la sesión.
- Envío del historial completo de cada mentor a Gemini dentro de los límites de tamaño y validación establecidos por el backend.
- Indicador de análisis, manejo de errores y desplazamiento interno de mensajes.
- Campo multilínea: Enter para enviar y Shift + Enter para insertar saltos de línea.
- Diseño responsive con navegación adaptable para teléfonos, tablets y escritorio.
- Integración de información bursátil mediante la API de Massive.
- Panel bursátil de visualización condicional según el mentor seleccionado.
- Consulta del precio de cierre, apertura, máximo, mínimo, volumen y variación porcentual de Tesla (TSLA).
- Presentación de datos correspondientes a la sesión bursátil anterior.
- Identificación de la fuente, moneda y fecha de sesión bursátil.
- Almacenamiento temporal en caché de consultas bursátiles.
- Manejo de estados de carga, errores y datos no disponibles.
- Servidor de desarrollo local mediante Node.js, independiente de Vercel.
- Sección Somos con información del proyecto y uso responsable de IA.
- Pruebas automatizadas con Vitest y mocking de llamadas externas.

## Tecnologías

### Frontend

- HTML5.
- CSS3.
- JavaScript (ES Modules).
- History API.
- DOM API.
- Fetch API.
- Diseño responsive.

### Backend

- Node.js.
- Módulo nativo HTTP de Node.js.
- Vercel Serverless Functions.
- APIs REST.
- Variables de entorno.
- Validación de solicitudes.
- Caché en memoria.

### APIs externas

- Google Gemini API: generación de respuestas de los mentores virtuales.
- Massive API: consulta de información bursátil.

### Testing

- Vitest.
- Unit Testing.
- Mocking de servicios externos.
- Pruebas funcionales manuales.
- Pruebas de diseño responsive.

### Control de versiones y despliegue

- Git.
- GitHub.
- npm.
- Vercel.

## Estructura del proyecto

```text
mentor-club-lab/
├── api/
│   ├── functions.js          # Función serverless de IA
│   └── stocks.js             # API de información bursátil
├── assets/
│   └── images/              # Logotipo, mentores y empresas
├── docs/
│   └── screenshots/         # Evidencias visuales
├── src/
│   ├── index.html            # Estructura HTML de la SPA
│   ├── styles.css            # Estilos y diseño responsive
│   ├── app.js                # Inicialización y navegación
│   ├── dashboard.js          # Tarjetas dinámicas
│   ├── mentors.js            # Catálogo de mentores
│   ├── profile.js            # Perfil dinámico
│   ├── chat.js               # Conversaciones y peticiones
│   ├── history.js            # Historial por mentor
│   ├── stock-panel.js        # Renderizado del panel bursátil
│   ├── stock-service.js      # Consultas, caché y formato bursátil
│   └── utils.js              # Utilidades
├── tests/
│   ├── app.test.js           # Backend
│   ├── history.test.js       # Historial conversacional
│   ├── mentors.test.js       # Catálogo de mentores
│   ├── memory-api.test.js    # Memoria y validación de límites
│   ├── stocks.test.js        # API bursátil
│   └── stock-service.test.js # Servicio y fechas bursátiles
├── .env.example              # Plantilla de configuración
├── .gitignore
├── dev-server.mjs            # Servidor de desarrollo local
├── package.json
├── package-lock.json
├── vercel.json               # Configuración de despliegue
└── README.md
```

El archivo `.env` se genera localmente y no debe
incluirse en el control de versiones.


## Instalación y ejecución local

### Requisitos

- Node.js en una versión compatible con las dependencias
  instaladas y la opción `--env-file`.
- npm.
- Git.
- API Key de Google Gemini.
- API Key de Massive.

### Obtener el proyecto

El repositorio original de Mentor Club puede clonarse mediante:

```bash
git clone https://github.com/JunotQuiroz/mentor-club.git
cd mentor-club
npm ci
```

Si el repositorio es privado, se necesita acceso autorizado.

Para ejecutar las funcionalidades experimentales pendientes
de publicación, se debe utilizar la copia de desarrollo
mentor-club-lab.

### Configuración de variables de entorno

Si todavía no existe un archivo `.env`, copia la plantilla:

```bash
cp .env.example .env
```

Configura las variables correspondientes:

```dotenv
GEMINI_API_KEY=tu_clave_de_gemini
GEMINI_MODEL=gemini-3.1-flash-lite
MASSIVE_API_KEY=tu_clave_de_massive
```

Las credenciales reales deben permanecer exclusivamente
en el entorno del servidor.

No publiques el archivo `.env` en GitHub.

### Iniciar el servidor de desarrollo

Mentor Club Lab incorpora un servidor HTTP desarrollado
mediante el módulo nativo de Node.js.

Para iniciar la aplicación, ejecuta:

```bash
npm run dev
```

El script ejecuta internamente:

```bash
node --env-file=.env dev-server.mjs
```

Una vez iniciado el servidor, abre:

http://127.0.0.1:3000

El entorno de desarrollo permite utilizar ambas APIs
sin necesidad de iniciar sesión en Vercel ni vincular
un proyecto de desarrollo a esa plataforma.

### Detener el servidor

Presiona `Ctrl + C` en la terminal donde se encuentra
ejecutándose el servidor.

## Arquitectura y flujo de datos

Mentor Club utiliza una arquitectura modular que separa
la interfaz de usuario, la lógica de aplicación, los
servicios de consulta y la comunicación con APIs externas.

```mermaid
flowchart TD
    A[Usuario] --> B[Frontend SPA]

    B --> C[Chat y mentorId]
    C --> D[Historial del mentor]
    D --> E[POST /api/functions]
    E --> F[Validación y prompt]
    F --> G[Google Gemini API]
    G --> F
    F --> B

    B --> H[Panel bursátil]
    H --> I[Stock Service]
    I --> J[GET /api/stocks]
    J --> K[Validación y caché]
    K --> L[Massive API]
    L --> K
    K --> I
    I --> H
```

### Arquitectura de desarrollo y producción

| Componente | Desarrollo local | Producción |
| --- | --- | --- |
| Servidor | Node.js HTTP | Vercel |
| Frontend | SPA | SPA |
| Backend | Adaptador HTTP local | Serverless Functions |
| Inteligencia artificial | Google Gemini API | Google Gemini API |
| Información bursátil | Massive API | Massive API, prevista para v1.1.0 |
| Variables de entorno | Archivo .env local | Variables de entorno de Vercel |

El servidor local reutiliza los controladores del backend
para reducir las diferencias entre los entornos de
desarrollo y producción.

### Memoria conversacional

- Historiales independientes para cada mentor virtual.
- Conservación del contexto durante la sesión activa.
- Envío del historial completo a Gemini dentro de los
  límites establecidos por el backend.
- Validación del orden de los roles de usuario y modelo.
- Control del tamaño de las conversaciones.
- Rechazo de historiales incompletos o inválidos.
- Recuperación del historial al cambiar entre mentores.
- Aislamiento de las conversaciones entre mentores.

La memoria se conserva temporalmente en el frontend.
Todavía no existe persistencia mediante localStorage
ni una base de datos.

### Integración bursátil

El frontend solicita información a través del endpoint:

```text
GET /api/stocks?ticker=TSLA
```

El backend valida el símbolo bursátil, consulta la API
de Massive y normaliza la respuesta antes de enviarla
al frontend.

Los datos procesados incluyen:

| Campo | Descripción |
| --- | --- |
| ticker | Símbolo bursátil |
| company | Nombre de la empresa |
| currency | Moneda |
| open | Precio de apertura |
| close | Precio de cierre |
| high | Precio máximo |
| low | Precio mínimo |
| volume | Volumen negociado |
| change | Variación desde la apertura |
| changePercent | Variación porcentual desde la apertura |
| timestamp | Marca temporal proporcionada por la API |
| source | Fuente de información |
| dataType | Tipo de información bursátil |

El servicio utiliza una caché temporal para reducir
consultas repetidas al proveedor externo.

La caché del backend tiene una duración de 15 minutos.

La versión actual permite consultar Tesla (TSLA).
El panel se oculta cuando se selecciona un mentor
sin empresas bursátiles configuradas.

### Fecha de sesión bursátil

El procesamiento de fechas se realiza mediante la función:

```javascript
formatStockSessionDate(timestamp)
```

Esta función:

- Valida que la marca temporal sea numérica y válida.
- Aplica un ajuste de tres horas para identificar la
  fecha de sesión en los casos contemplados por la integración.
- Utiliza la zona horaria America/New_York.
- Formatea la fecha mediante Intl.DateTimeFormat y es-MX.
- Conserva el timestamp original sin modificarlo.
- Devuelve null cuando la fecha no es válida.

El ajuste contempla las sesiones que comienzan durante
la noche del día calendario anterior, de acuerdo con
la estructura de datos del proveedor.

Referencia técnica:

https://massive.com/knowledge-base/article/what-timezone-are-massives-timestamps-in

### Naturaleza de los datos bursátiles

La información corresponde a la sesión anterior
proporcionada por Massive y no representa una
cotización en tiempo real.

La variación mostrada se calcula entre el precio
de apertura y el precio de cierre de la misma sesión.

## Pruebas automatizadas

Mentor Club utiliza Vitest como herramienta de pruebas
automatizadas y mocking para simular las respuestas
de los proveedores externos Google Gemini y Massive.

### Distribución de pruebas

| Archivo | Pruebas |
| --- | ---: |
| mentors.test.js | 4 |
| history.test.js | 4 |
| app.test.js | 4 |
| memory-api.test.js | 5 |
| stocks.test.js | 8 |
| stock-service.test.js | 14 |
| **Total** | **39** |

### Cobertura funcional de las pruebas

Las pruebas contemplan diferentes componentes de
la aplicación:

- Catálogo y configuración de mentores.
- Historial conversacional independiente.
- Validación de peticiones del backend.
- Integración con Google Gemini.
- Validación de roles y límites del historial.
- Consulta de información bursátil.
- Validación de símbolos bursátiles.
- Procesamiento de respuestas de Massive.
- Manejo de errores de conexión.
- Almacenamiento temporal en caché.
- Exclusión de respuestas fallidas de la caché.
- Procesamiento de fechas de sesión bursátil.
- Validación de marcas temporales inválidas.

### Ejecutar las pruebas

```bash
npm test
```

### Ejecutar en modo watch

```bash
npm run test:watch
```

### Evolución de las pruebas automatizadas

| Etapa | Pruebas aprobadas |
| --- | ---: |
| Versión académica v1.0.0 | 17 |
| Integración del backend bursátil | 25 |
| Integración del servicio bursátil | 35 |
| Corrección y validación de fechas bursátiles | 39 |

### Resultados

Última ejecución documentada: 19 de diciembre de 2026.

- Archivos de pruebas aprobados: 6 de 6.
- Pruebas automatizadas aprobadas: 39 de 39.
- Pruebas fallidas: 0.
- Porcentaje de aprobación: 100 %.
- Duración registrada: 176 ms.

El porcentaje de aprobación representa las pruebas
ejecutadas y no equivale a un 100 % de cobertura
del código fuente.

Los mensajes de error que aparecen durante determinadas
pruebas corresponden a escenarios simulados para validar
el manejo de fallos de conexión y respuestas inválidas.

### Evidencia de la versión académica

![17 pruebas automatizadas](docs/screenshots/pruebas.png)

### Evidencia de Mentor Club Lab

![39 pruebas automatizadas](docs/screenshots/pruebas-v1.1.0.webp)

### Pruebas funcionales manuales

Adicionalmente, se realizaron pruebas manuales mediante
el navegador, VS Code y la herramienta curl.

- Inicio correcto del servidor local.
- Procesamiento de solicitudes GET y POST de prueba.
- Procesamiento de parámetros de consulta.
- Respuestas JSON.
- Rechazo de solicitudes con JSON inválido.
- Rechazo de métodos HTTP no permitidos.
- Rechazo de encabezados Host no autorizados.
- Rechazo de solicitudes con orígenes externos no permitidos.
- Comunicación con Google Gemini.
- Comunicación con Massive.
- Recuperación del historial al cambiar de mentor.
- Aislamiento del historial conversacional.
- Visualización condicional del panel bursátil.
- Adaptación del panel a diferentes tamaños de pantalla.
- Visualización de la fecha de sesión bursátil corregida.

Las rutas temporales utilizadas durante el desarrollo
del servidor fueron retiradas después de completar
las pruebas correspondientes.

## Seguridad y limitaciones

### Protección de credenciales

- Las credenciales se administran mediante variables
  de entorno del servidor.
- Las claves de Gemini y Massive no se incluyen
  en el código del frontend.
- El archivo .env debe permanecer excluido de Git.
- El archivo .env.example contiene únicamente valores
  de configuración de ejemplo.

### Validación y seguridad del backend

- Validación del identificador del mentor.
- Validación de mensajes e historial conversacional.
- Validación del orden de los roles.
- Control del tamaño de las solicitudes.
- Validación de símbolos bursátiles permitidos.
- Manejo de errores de servicios externos.
- Validación de métodos HTTP.
- Validación del formato JSON de las solicitudes.

### Seguridad del servidor de desarrollo

El servidor local incorpora medidas orientadas a
restringir su utilización al entorno de desarrollo:

- Escucha en la interfaz local 127.0.0.1.
- Validación del encabezado Host.
- Validación de los encabezados Origin y Sec-Fetch-Site.
- Restricción de las rutas y archivos públicos.
- Límite del tamaño de las solicitudes.
- Validación del contenido de las solicitudes POST.
- Respuestas HTTP apropiadas ante solicitudes inválidas.

Estas medidas no representan una auditoría integral
de seguridad ni sustituyen mecanismos de autenticación
y autorización.

### Auditoría de dependencias

El 19 de diciembre de 2026 se realizó una auditoría
de las dependencias del proyecto.

Inicialmente, la auditoría completa reportó
37 vulnerabilidades vinculadas al árbol de
dependencias de la CLI de Vercel.

Debido a la implementación de un servidor de
desarrollo nativo de Node.js, se eliminó la CLI
de Vercel de las dependencias locales.

| Indicador | Antes | Después |
| --- | ---: | ---: |
| Vulnerabilidades críticas | 1 | 0 |
| Vulnerabilidades altas | 20 | 0 |
| Vulnerabilidades moderadas | 16 | 0 |
| Total | 37 | 0 |
| Dependencias directas de desarrollo | 2 | 1 |
| Pruebas automatizadas aprobadas | 39 | 39 |

Comandos de verificación:

- npm audit
- npm audit --omit=dev
- npm test

Ambas auditorías reportaron cero vulnerabilidades
conocidas después de la optimización.

Vitest permanece como única dependencia directa
de desarrollo.

La eliminación de la CLI no afecta el despliegue
existente en Vercel ni las funcionalidades locales
validadas de Mentor Club.

Los resultados corresponden a la fecha de la
auditoría y no garantizan la ausencia absoluta
de vulnerabilidades.

### Limitaciones actuales

- No existe un sistema de autenticación de usuarios.
- No existe persistencia de conversaciones en una
  base de datos.
- El historial conversacional se pierde al recargar
  la aplicación.
- La información bursátil no corresponde a
  cotizaciones en tiempo real.
- La disponibilidad de los servicios depende de
  las APIs externas y sus respectivos límites.
- La consulta bursátil está limitada a los símbolos
  configurados; actualmente, Tesla (TSLA).
- La gráfica histórica de precios se encuentra
  pendiente de implementación.
- El procesamiento de las fechas bursátiles depende
  del formato de los datos del proveedor.
- Las respuestas generadas por IA pueden contener
  errores o imprecisiones.

Las consultas se envían a servicios externos.
Se recomienda no introducir datos personales
sensibles o información confidencial.

La información bursátil tiene fines educativos
e informativos.

## Despliegue

### Versión académica estable

Mentor Club v1.0.0 se encuentra desplegado en
Vercel y fue aprobado como Proyecto Integrador
del Módulo 3 del Bootcamp Full Stack Web
Development de Henry.

**URL pública:**

https://mentor-club-nu.vercel.app

La versión académica se conserva mediante
la etiqueta v1.0.0 de Git.

### Arquitectura de despliegue

Mentor Club utiliza un servidor local nativo
de Node.js para el desarrollo y Vercel como
plataforma de despliegue.

El nuevo procedimiento contempla la integración
entre GitHub y Vercel, sin requerir la instalación
de Vercel CLI como dependencia local.

El archivo vercel.json conserva la configuración
de construcción, directorio de salida y reglas
de navegación SPA.

### Variables de entorno

- GEMINI_API_KEY
- GEMINI_MODEL
- MASSIVE_API_KEY

Las credenciales se configuran directamente
en el entorno correspondiente de Vercel.

### Procedimiento previsto de publicación

1. Verificar las pruebas automatizadas y auditorías.
2. Preparar una rama de publicación en Git.
3. Registrar los cambios mediante commits.
4. Verificar la conexión entre GitHub y Vercel.
5. Confirmar cuál es la rama de producción.
6. Configurar las variables del entorno Preview.
7. Publicar la rama de desarrollo en GitHub.
8. Validar el despliegue Preview.
9. Autorizar la integración a la rama de producción.
10. Verificar el despliegue definitivo.
11. Crear la etiqueta de versión correspondiente.

### Estado del despliegue

- v1.0.0: publicada en producción.
- v1.1.0: validada localmente y pendiente
  de publicación.

La versión experimental no debe actualizar
la versión de producción hasta completar
las validaciones correspondientes.

## Capturas de pantalla

### Versión académica v1.0.0

#### Dashboard — Versión de escritorio

![Dashboard de Mentor Club](docs/screenshots/dashboard.png)

#### Asesoría virtual — Elon Musk

![Chat con Elon Musk](docs/screenshots/elon.png)

#### Asesoría virtual — Tony Stark

![Chat con Tony Stark](docs/screenshots/tony.png)

#### Asesoría virtual — Bruce Wayne

![Chat con Bruce Wayne](docs/screenshots/bruce.png)

#### Sección Somos — Versión de escritorio

![Sección Somos](docs/screenshots/about.png)

#### Diseño responsive — Smartphone

<p align="center">
  <img src="docs/screenshots/dashboard-responsive.png" alt="Dashboard responsive" width="320">
  <img src="docs/screenshots/about-responsive.png" alt="Sección Somos responsive" width="320">
</p>

### Mentor Club Lab — Próxima versión v1.1.0

#### Servidor de desarrollo local

Ejecución de Mentor Club mediante Node.js,
sin depender de la CLI de Vercel.

![Servidor local](docs/screenshots/servidor-local.png)

#### Integración de la API de Massive

Respuesta JSON del endpoint bursátil para Tesla (TSLA).

![API bursátil](docs/screenshots/api-stocks.png)

#### Panel bursátil — Escritorio

Visualización del precio de cierre, variación,
apertura, máximo, mínimo, volumen, fecha y fuente.

![Panel bursátil en escritorio](docs/screenshots/stock-panel-desktop.png)

#### Panel bursátil — Tablet y Smartphone

El panel bursátil se adapta al tamaño de pantalla
y se integra dentro de la sección Perfil en las
resoluciones correspondientes.

<p align="center">
  <img src="docs/screenshots/stock-panel-tablet.png" alt="Panel bursátil en tablet" width="500">
  <img src="docs/screenshots/stock-panel-mobile.png" alt="Panel bursátil en smartphone" width="320">
</p>

#### Validación del diseño responsive

| Resolución evaluada | Resultado |
| --- | --- |
| 320 px | Aprobada |
| 767 px | Aprobada |
| 768 px | Aprobada |
| 1024 px | Aprobada |
| 1280 px | Aprobada |
| 1440 px | Aprobada |
| 1920 px | Aprobada |

#### Pruebas automatizadas

Resultado de 39 pruebas aprobadas mediante Vitest.

![Resultados de Vitest](docs/screenshots/pruebas-v1.1.0.png)


## Registro del uso de inteligencia artificial en el desarrollo

Durante el desarrollo de Mentor Club se utilizó ChatGPT
como herramienta de asistencia técnica y aprendizaje,
además de Google Gemini como motor de inteligencia
artificial de la aplicación.

El desarrollo se realizó mediante una metodología
incremental basada en la explicación de conceptos,
implementación manual del código, validación funcional,
identificación de errores y pruebas automatizadas.

### Desarrollo de la versión académica v1.0.0

| Etapa | Uso de IA durante el desarrollo | Verificación realizada |
| --- | --- | --- |
| Planeación y arquitectura | Organización del proyecto, división en módulos y explicación de conceptos. | Revisión de la estructura y seguimiento de avances mediante Git. |
| HTML, CSS y diseño responsive | Propuestas de código, ajustes de interfaz y explicación de Flexbox, media queries y dimensiones adaptables. | Revisión visual en distintas resoluciones. |
| JavaScript y navegación SPA | Asistencia en la implementación y explicación de eventos, History API, arreglos y funciones. | Pruebas funcionales de navegación y comprobaciones de sintaxis. |
| Integración con Gemini | Diseño de prompts por mentor, manejo asíncrono y configuración de la función serverless. | Conversaciones de prueba y revisión de las variables de entorno. |
| Memoria conversacional | Implementación de historiales independientes, envío de contexto y validación de roles y tamaño. | Pruebas de conversación y pruebas automatizadas. |
| Testing y seguridad | Propuestas de pruebas con Vitest, mocking y validación de peticiones. | Ejecución de 17 pruebas automatizadas y revisión de auditoría npm. |
| Documentación y despliegue | Elaboración del README, configuración de Vercel y revisión de requisitos académicos. | Revisión del autor, respaldo en GitHub y despliegue en producción. |
| Optimización de dependencias | Análisis de vulnerabilidades y eliminación de la CLI de Vercel. | Reducción de 37 a 0 vulnerabilidades reportadas por npm y conservación de las 39 pruebas aprobadas. |

### Desarrollo experimental — Próxima versión v1.1.0

| Etapa | Uso de IA durante el desarrollo | Verificación realizada |
| --- | --- | --- |
| Control de versiones | Separación de la versión académica y el entorno experimental. | Conservación de la versión estable v1.0.0. |
| Integración de Massive | Diseño del endpoint bursátil y procesamiento de respuestas JSON. | Consultas exitosas de información bursátil de Tesla. |
| Backend bursátil | Validación de símbolos, normalización de datos, cálculo de variaciones y manejo de errores. | Pruebas automatizadas del endpoint. |
| Caché | Implementación de almacenamiento temporal para reducir consultas externas. | Pruebas de almacenamiento y manejo de respuestas fallidas. |
| Servicio bursátil | Separación de la lógica de consulta y presentación de los datos. | Pruebas automatizadas del servicio. |
| Panel bursátil | Integración visual, diseño responsive y renderizado condicional. | Validación manual en siete resoluciones de pantalla. |
| Servidor HTTP local | Explicación e implementación del módulo HTTP nativo de Node.js. | Inicio exitoso mediante npm run dev. |
| Adaptador HTTP | Adaptación local de las solicitudes y respuestas de las funciones serverless. | Pruebas manuales de solicitudes GET y POST. |
| Seguridad local | Validación de encabezados, métodos HTTP, cuerpos JSON y límites de solicitudes. | Pruebas manuales mediante curl. |
| Integración de APIs | Configuración del servidor para reutilizar los controladores de Gemini y Massive. | Comunicación exitosa con ambos servicios. |
| Memoria conversacional | Verificación del aislamiento y recuperación del contexto por mentor. | Conversaciones de prueba con Elon Musk, Tony Stark y Bruce Wayne. |
| Fechas bursátiles | Investigación del significado del timestamp y procesamiento de la fecha de sesión. | Corrección visual y cuatro pruebas automatizadas adicionales. |
| Testing | Ampliación de las pruebas del backend y los servicios. | 39 pruebas automatizadas aprobadas. |
| Documentación | Actualización técnica y registro de evidencias del desarrollo experimental. | Revisión manual del README. |

### Metodología de aprendizaje

La inteligencia artificial se utilizó como herramienta
de acompañamiento técnico, no como sustituto del
aprendizaje del desarrollador.

El proceso de trabajo consistió en:

1. Identificar la funcionalidad o el problema.
2. Analizar los conceptos técnicos involucrados.
3. Solicitar propuestas y explicaciones a la IA.
4. Implementar manualmente los cambios en VS Code.
5. Ejecutar pruebas funcionales.
6. Analizar errores y resultados.
7. Aplicar correcciones incrementales.
8. Ejecutar pruebas automatizadas.
9. Documentar los cambios.
10. Preparar los cambios para su incorporación al
    control de versiones.

Las decisiones de implementación, ejecución y
validación fueron supervisadas por el autor
del proyecto.

### Registro de conversación del desarrollo académico

https://chatgpt.com/share/6b1f2fe4-68a0-83e8-b795-a91b4ca29779

## Estado y próximos pasos

### Versión v1.0.0 — Proyecto académico

- [x] Arquitectura SPA.
- [x] Dashboard y perfiles dinámicos.
- [x] Integración de Google Gemini.
- [x] Personalidades independientes.
- [x] Memoria conversacional por mentor.
- [x] Navegación mediante History API.
- [x] Diseño responsive.
- [x] 17 pruebas automatizadas aprobadas.
- [x] Documentación del proyecto.
- [x] Despliegue en producción mediante Vercel.
- [x] Aprobación del proyecto integrador por Henry.
- [x] Conservación de la versión estable mediante Git.

### Versión v1.1.0 — Integración bursátil

- [x] Creación del entorno Mentor Club Lab.
- [x] Integración de la API de Massive.
- [x] Creación del endpoint bursátil.
- [x] Normalización de respuestas JSON.
- [x] Validación de símbolos bursátiles.
- [x] Implementación de caché.
- [x] Creación del servicio bursátil.
- [x] Creación del panel bursátil.
- [x] Visualización condicional por mentor.
- [x] Diseño responsive del panel.
- [x] Manejo de errores y estados de carga.
- [x] Servidor local mediante Node.js.
- [x] Adaptación local de funciones serverless.
- [x] Validación de solicitudes HTTP.
- [x] Integración local de Gemini y Massive.
- [x] Validación de memoria conversacional.
- [x] Corrección de la fecha de sesión bursátil.
- [x] 39 pruebas automatizadas aprobadas.
- [x] Finalización y revisión de la documentación.
- [ ] Revisión final de seguridad y dependencias.
- [ ] Integración de cambios al repositorio.
- [ ] Despliegue y validación en Vercel Preview.
- [ ] Publicación de la versión v1.1.0.
- [ ] Creación de la etiqueta de versión correspondiente.

### Versión v1.2.0 — Persistencia local

- [ ] Implementar persistencia mediante localStorage.
- [ ] Conservar el historial al recargar la aplicación.
- [ ] Recuperar conversaciones almacenadas.
- [ ] Mantener la independencia del historial por mentor.
- [ ] Implementar eliminación de conversaciones.
- [ ] Ampliar las pruebas automatizadas.
- [ ] Actualizar la documentación.

### Mejoras futuras

- [ ] Gráficas históricas de información bursátil.
- [ ] Ampliación del catálogo de mentores.
- [ ] Incorporación de nuevas empresas bursátiles.
- [ ] Sistema de autenticación de usuarios.
- [ ] Persistencia de conversaciones en una base de datos.
- [ ] Gestión de perfiles de usuario.
- [ ] Organización de conversaciones por proyecto.
- [ ] Optimización del consumo de tokens.
- [ ] Evaluación de nuevos proveedores y modelos de IA.
- [ ] Evaluación de accesibilidad web.
- [ ] Monitoreo de errores y disponibilidad de servicios.


## Uso responsable de IA

Las personalidades son simulaciones educativas generadas por inteligencia artificial. Las respuestas no constituyen declaraciones reales de las personas o personajes representados, ni implican participación, autorización o respaldo de sus titulares. La IA puede cometer errores y no sustituye asesoramiento profesional. Los nombres, imágenes y marcas pertenecen a sus respectivos titulares; su inclusión académica no implica licencia para explotación comercial.

## Autor

Junot Quiroz · Henry Full Stack Web Development · Módulo 3 · 2026.

Proyecto académico. No se declara una licencia abierta para su redistribución.
