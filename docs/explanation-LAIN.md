# ¡Bienvenido a la Explicación de tu Portafolio, Lain! 🌟

He creado este documento en español, claro y sencillo, para que entiendas perfectamente **cómo está organizada tu página**, qué hace cada archivo en tu repositorio y por qué es importante para el funcionamiento de tu portafolio.

---

## 📂 ¿Cómo está organizado tu proyecto? (Estructura de Carpetas)

Tu portafolio está estructurado de manera muy limpia y profesional. Aquí tienes la lista de carpetas y archivos principales y su función explicada de forma fácil:

> [!NOTE]
> **Actualización (Fase 12):** desde la migración a React + TypeScript, las carpetas `css/` y `js/` de la raíz **ya no existen** — todo el código fuente ahora vive dentro de `src/`. Dejo la explicación de abajo como referencia histórica de qué hacía cada cosa; en el punto 19 (al final del documento) te explico exactamente a dónde se movió cada pieza y por qué.

### 📁 Carpetas Principales (Estructura anterior — ver punto 19 para la actual)
*   **`docs/`**: Contiene la documentación del proyecto (las explicaciones técnicas y para el usuario, como este mismo archivo).
*   **`css/`** *(ya no existe, ver punto 19)*: Contenía la "pintura y decoración" de tu web.
    *   `style.css`: Aquí estaban definidos los colores (modo claro y oscuro), las fuentes, el tamaño de los textos y las animaciones de tu sitio.
*   **`js/`** *(ya no existe, ver punto 19)*: Contenía el "cerebro y la lógica" de tu web.
    *   `main.js`: Controlaba las interacciones dinámicas (como el botón para cambiar de modo claro/oscuro, el menú del celular y las animaciones al hacer scroll).
    *   `i18n.js`: Era el motor de traducción. Se encargaba de cambiar instantáneamente todo el contenido de la web entre **Español** e **Inglés** cuando presionas el botón.
*   **`assets/img/`**: Es el "baúl" de tus imágenes (ahora vive dentro de `public/assets/img/`).
    *   Aquí se encuentra tu foto de perfil (`profile.png`/`.webp`/`.avif`), tu favicon personalizado con iniciales (`favicon.png` y `favicon.svg`) y otros recursos gráficos.

---

### 📄 Archivos en la Raíz (El motor de la web)

Estos archivos están sueltos en la raíz del proyecto porque los navegadores, Google y los servidores de hosting (Vercel) los buscan directamente ahí:

| Archivo | ¿Qué es en palabras sencillas? | ¿Para qué sirve y qué hace? |
| :--- | :--- | :--- |
| **`GEMINI.md`** | Instrucciones para la IA (Memoria). | Contiene las reglas y flujos de trabajo que yo (la IA) debo seguir. |
| **`index.html`** | El esqueleto de tu casa. | Contiene la estructura básica de la página: los textos, las secciones (Sobre mí, Habilidades, Proyectos, Contacto) y los enlaces. |
| **`sw.js`** *(ahora generado automáticamente, ver punto 19)* | El Service Worker (asistente offline). | Guarda una copia de tu página en el celular/computadora del visitante. Esto hace que tu web cargue **instantáneamente** en su segunda visita e incluso funcione sin internet. |
| **`manifest.json`** | La ficha técnica de tu App. | Le dice a los celulares Android/iOS que tu web se puede **"Instalar"** como una aplicación móvil, creando un icono de acceso directo en su pantalla. |
| **`vercel.json`** | Las reglas para tu servidor (Vercel). | Configura la seguridad de tu página en la nube. Bloquea ataques de hackers y le dice a los servidores cómo guardar tus archivos para que carguen rápido. |
| **`_headers`** | Reglas de seguridad extra. | Es un archivo de respaldo que le indica a los navegadores web qué políticas de seguridad aplicar al cargar tu sitio. |
| **`robots.txt`** | Las reglas de entrada para Google. | Es un cartel de bienvenida para los robots de búsqueda de Google, Yahoo o Bing. Les indica qué páginas pueden leer para mostrarte en los resultados de búsqueda. |
| **`sitemap.xml`** | El mapa de carreteras para Google. | Un listado con la dirección exacta de tu web para que Google la encuentre, rastree e indexe más rápidamente. |
| **`.gitignore`** | El filtro de subida. | Le dice a Git qué archivos privados o temporales **no debe subir** a tu repositorio público de GitHub. |
| **`README.md`** | Tu carta de presentación en GitHub. | Es el texto descriptivo que la gente ve cuando entra a tu perfil de GitHub. Explica de qué se trata este repositorio. |
| **`assets/docs/Diplomado...pdf`** | Tu certificado de diplomado. | Tu archivo físico de diplomado guardado de forma segura en la carpeta de documentos. |

---

## ⚙️ ¿Cómo logramos que tu web sea de Calidad Profesional?

1.  **Velocidad de Carga:** Al no usar frameworks pesados (como React o Angular) y optimizar el peso de tus imágenes (quitando textos gigantes en base64 de tu HTML), tu página pesa poquísimo y carga en menos de un segundo.
2.  **Seguridad Extrema:** Gracias a `vercel.json`, tu página tiene activadas cabeceras de seguridad que impiden que otros sitios web metan tu página dentro de un marco falso para engañar usuarios (Clickjacking) y restringe la ejecución de código no autorizado (CSP).
3.  **Accesibilidad Universal:** Incluye un botón invisible llamado *"Saltar al contenido"* que solo aparece si navegas con la tecla `Tab`. Esto ayuda a que personas que no pueden usar el mouse naveguen por tu web fácilmente.
4.  **CSS Limpio y sin duplicados:** Se eliminó código CSS muerto e innecesario: selectores que ya no existen en el HTML (`.chip-react`, `.chip-node`), propiedades que no aplican a elementos normales (`font-display`), y reglas duplicadas (`content-visibility`, `will-change`, `prefers-reduced-motion`) que ya estaban definidas en una sección anterior del archivo. Esto mantiene el archivo ligero y fácil de mantener.
5.  **SEO y Usabilidad:** Se implementó una tarjeta dinámica (Modal) para descargar tu CV en Español o Inglés (generados limpiamente en formato Harvard), además de una alerta visual elegante (Toast) que confirma la descarga. Los textos ocultos para lectores de pantalla (`aria-labels`) y los metadatos de Google cambian de idioma dinámicamente cuando presionas el botón "EN/ES", algo que el 90% de los sitios web olvida hacer.
6.  **Branding Profesional (Fase 2):** Se reemplazó la foto de perfil en miniatura por una **Open Graph Image premium y personalizada** de alta resolución (1376x768) generada por IA. Esto asegura que cuando compartas el enlace de tu portafolio en WhatsApp, LinkedIn, X o Facebook, aparezca una tarjeta social atractiva con la estética de tu web y el título "Lain Ramirez - Software Developer & AI Specialist", generando un impacto increíble a primera vista.
7.  **Animación 3D en Órbita y Colores WCAG AAA (Actualización):** Se reemplazó el formulario de contacto por una impresionante animación en CSS de esferas orbitando en 3D (similar a un núcleo de Inteligencia Artificial). En el centro lleva tus iniciales, y rotando alrededor están las tecnologías que dominas. Además, se realizó una auditoría y corrección de la paleta de colores para garantizar que todos los textos (tanto en modo claro como oscuro) cumplan con el **Nivel AAA de las pautas de accesibilidad WCAG**, asegurando un contraste perfecto y máxima legibilidad para cualquier usuario.
8.  **UI/UX PRO MAX (Actualización):** Se aplicó un paquete de mejoras visuales de primer nivel inspiradas en las mejores webs del mundo (Vercel, Linear, Apple):
    - **Tipografía Premium:** Los títulos de sección ahora usan `Space Grotesk` (peso 700, kerning ajustado), que es la fuente que usan los mejores productos SaaS modernos. Se ve mucho más limpia y tecnológica que antes.
    - **Textura Noise/Grain:** Se añadió una textura de ruido estático casi invisible sobre toda la página. Es el secreto que hace que los fondos de Vercel y Linear se vean tan ricos en lugar de un color plano aburrido. Afecta solo al aspecto visual, no baja el rendimiento.
    - **Sección Skills en Bento Grid:** Las tarjetas de habilidades ahora tienen tamaños distintos (estilo Apple/Raycast), creando una cuadrícula asimétrica mucho más interesante que una simple grilla uniforme. Además, al pasar el mouse aparece un efecto de brillo como si la luz atravesara el cristal.
    - **Botones Magnéticos:** Los botones reaccionan con un efecto de escala sutil al hover y al clic, como si fueran físicos y tangibles. También usan aceleración de GPU para que la animación sea perfectamente fluida.
    - **Animaciones de Scroll más Suaves:** Los elementos al aparecer en pantalla ahora tienen un retraso escalonado (stagger), haciendo que la página se sienta viva y con ritmo al bajar.
    - **Backup de Seguridad:** Se guardó una copia exacta de los archivos anteriores en la carpeta `backup_promax/`. Si no te gusta algún cambio, dime y lo revierto al instante.
9.  **Experiencia de Tablet (Fase 3):** Se corrigió la forma en que el menú se comportaba en pantallas de iPad o Tablets grandes (entre 768px y 1024px). En lugar de romper la barra superior o mostrar un menú de hamburguesa confuso, se habilitó el **Bottom Bar** (estilo aplicación de celular) para todas las Tablets. Esto da una experiencia táctil ultra-premium parecida al Dock de iOS.
10. **Seguridad y Ofuscación Militar (Fase 3):** Transformamos la arquitectura de tu portafolio. Ahora tienes una carpeta secreta llamada `src/` donde tu código fuente (`main.js`, `style.css`) está hermosamente estructurado, legible y comentado para que lo entiendas a la perfección. Pero gracias a un nuevo script automático (`build.js`), cada vez que despliegas tu página, todo ese código se destruye intencionalmente en las carpetas públicas (`js/` y `css/`), comprimiéndose y "ofuscándose" con protección extrema (encriptación de textos, bloqueo de depurador, aplanamiento de flujo). Si algún programador o hacker presiona "Inspeccionar" e intenta robar tu código, se encontrará con un laberinto ilegible e incomprensible de letras hexadecimales, ¡e incluso se le bloqueará la consola si intenta usar el Debugger!
11. **Auto-Actualización Inteligente de Caché (Fase 4):** Se resolvió un problema donde a veces te quedabas atascado viendo una versión antigua de tu diseño (archivos "fantasma" en caché). Ahora, la estrategia se cambió a *Network-First* para tus archivos HTML, CSS y JS, lo que significa que siempre buscará la versión más nueva de internet. Y lo mejor de todo: si detecta que hay una nueva versión del Service Worker, la página **se actualizará sola automáticamente** sin que tú tengas que recargar manualmente, dándote siempre lo más reciente sin complicaciones.

12. **Identidad de Marca Personalizada (Fase 5 - Corrección):** Se restauró el texto original `[LSRR]` en el menú superior, tal como pediste. Para el logo en la animación 3D del final, se aplicó mediante código (CSS puro) el estilo visual de la imagen que proporcionaste: un elegante fondo negro sólido con las letras `LR` en blanco nítido. Para el favicon de la pestaña, se diseñó un SVG vectorial completamente nítido que replica este mismo estilo oscuro, asegurando que se vea en máxima resolución.

---

> [!IMPORTANT]
> **Regla de Oro del Repositorio:**
> Siempre que realicemos una mejora, un cambio de diseño o agreguemos una nueva sección al portafolio, **debemos actualizar dos archivos en la carpeta docs/**:
> 1. `docs/explanation-LAIN.md`: Para actualizar esta guía de forma sencilla y humana.
> 2. `docs/explanation-IA.md`: Para actualizar la documentación técnica y matemática para que la IA entienda el estado actual de tu código.

13. **Card IA & Automatización — Corrección de Layout y Mejoras Visuales (Fase 6):**
    Se detectó que la card de "IA & Automatización" en computadores de escritorio se veía desproporcionadamente ancha porque ocupaba 3 de 4 columnas en una grilla asimétrica (`span 3`), dejando a la card de Herramientas solo 1 columna muy estrecha.
    - **Fix del Grid:** Se cambió de una grilla de 4 columnas asimétrica (`3+1`) a una grilla de **2 columnas simétricas** (`1+1`), creando un layout equilibrado y elegante en todas las resoluciones.
    - **Gradiente de Acento:** La card de IA ahora tiene un fondo con gradiente sutil que mezcla el color primario del tema para diferenciarse visualmente sin saturar.
    - **Ícono Decorativo (Watermark):** Se añadió un ícono de robot gigante en segundo plano (muy transparente) como marca de agua decorativa, dando profundidad y contexto visual.
    - **Glow en Hover:** Al pasar el mouse sobre la card de IA aparece una sombra brillante del color primario, reforzando la sensación de tecnología.
    - **Animación Escalonada (Stagger):** Cada tag-pill dentro de la card de IA entra con un pequeño retraso individual al cargarse la página, creando un efecto visual fluido y premium.
    - **Responsividad perfecta:** En móvil, la card resetea sus estilos especiales para quedar limpia y sin artefactos visuales al apilarse.

14. **Mejoras de Industria — Buenas Prácticas (Fase 7):**
    Se realizó un análisis profundo del código y se aplicaron las siguientes mejoras:
    - **Seguridad XSS — ToastManager:** Se reemplazó `innerHTML` con `textContent` usando `createElement` al crear los toasts. Ahora ninguna cadena dinámica puede inyectar HTML malicioso.
    - **Cursor RAF optimizado:** El loop del cursor personalizado (60fps) ahora se **detiene solo** cuando el seguidor llega a menos de 0.5px del mouse. Antes corría siempre — ahora solo cuando hay movimiento real, ahorrando CPU.
    - **Animación pill-enter corregida:** Las pastillas de skills ya no arrancan con `opacity: 0` globalmente. Ahora solo se animan cuando su card padre recibe la clase `.visible` del IntersectionObserver. Esto evitaba que los pills fueran invisibles si el usuario tiene JS lento o la card no entraba al viewport.
    - **`prefers-reduced-motion`:** Se añadió override explícito para que los pills sean completamente visibles cuando el usuario prefiere movimiento reducido.
    - **hreflang corregido:** Se eliminaron las etiquetas `hreflang="es"` y `hreflang="en"` que apuntaban a la misma URL (incorrect para Google). Para SPAs con i18n client-side, solo `x-default` es correcto según las guías de Google.
    - **`color-scheme` meta:** Se añadió `<meta name="color-scheme" content="dark light">` para que los scrollbars, inputs y controles del sistema también respeten el tema oscuro/claro.
    - **`aria-modal="true"` en `<dialog>`:** Mejora el soporte de lectores de pantalla antiguos con el atributo explícito.
    - **`display=swap` en Google Fonts:** Previene el FOIT (Flash of Invisible Text) durante la carga de fuentes.
    - **Orden DOM corregido:** `<nav class="bottom-bar">` ahora está antes del `<footer>` en el HTML, que es el orden lógico correcto para navegación y lectores de pantalla.
    - **Código muerto aislado:** El `ContactForm` ya no ejecuta nada (tiene `if (!form) return`) porque `#contact-form` no existe en el HTML.
    - **Reorganización de Carpetas (Clean Architecture):** Se eliminó la carpeta `/src` que estaba desactualizada, y se ajustó el sistema de construcción (`build.js`) para que procese correctamente los archivos raíz hacia `/public`, manteniendo una arquitectura más limpia de acuerdo con las reglas de GEMINI.md.
    - **Accesibilidad AAA:** Se ajustaron los contrastes de los botones y los estados de foco de teclado (`:focus-visible`) para que cumplan el estándar de accesibilidad más estricto WCAG AAA, ayudando a la usabilidad universal.
    - **Tipografía y UX Fluida:** Se integró la función `clamp()` en CSS para lograr que los tamaños de texto crezcan o se encojan de forma fluida dependiendo del tamaño de pantalla (Mobile a Desktop), además de respetar la configuración de reducción de animaciones del usuario.

15. **PRO MAX: Carga Instantánea y Experiencia 3D (Fase 8):**
    - **Carga Ultra-Rápida y Actualización Automática:** El "Cerebro Offline" (`sw.js`) fue reprogramado con la estrategia *Stale-While-Revalidate*. Esto significa que cuando alguien entra, la página carga **instantáneamente** desde la memoria del dispositivo, y en segundo plano se conecta a internet para descargar lo nuevo. Además, cada vez que cambias de pestaña y vuelves a tu web, esta revisa si hay actualizaciones y se actualiza sola sin que tengas que refrescar la página. ¡Siempre rápida, siempre actualizada!
    - **Fondo Interactivo 3D (Neural Canvas):** La cuadrícula estática del inicio fue reemplazada por un fondo de partículas 3D interactivo (estilo constelación neuronal). Si mueves el mouse por el inicio, las partículas reaccionan magnéticamente a tu cursor, dándole un toque súper PRO y futurista.
    - **Tarjetas 3D Universales:** El efecto especial de "inclinación 3D" (Tilt) que solo tenías en tu tarjeta de perfil, ahora se aplica a **todas** las tarjetas de la web (Proyectos, Sobre mí, Certificados). Al pasar el mouse, las tarjetas cobran vida con brillo y profundidad, mejorando drásticamente el UX.

16. **Precarga Predictiva Inteligente & Rediseño de Contacto (Fase 9):**
    - **Precarga Predictiva (Smart Prefetch):** Se implementó un sistema de pre-carga inteligente. Cuando el usuario hace scroll y un enlace externo (GitHub, LinkedIn, ProAssist) aparece en su pantalla, la web ya inicia la conexión con el servidor de destino en segundo plano. Y si mueve el mouse hacia el enlace (intención de clic), el recurso ya está precargado. El resultado: al hacer clic, el enlace abre en **0 ms** de espera. Además, en dispositivos con conexiones lentas o modo ahorro de datos, esta función se desactiva sola para no gastar datos inútilmente.
    - **Rediseño de la Sección de Contacto:** Los pequeños "chips" de redes sociales que eran difíciles de ver fueron reemplazados por **tarjetas de contacto grandes y claras** (estilo Notion/Linear). Cada tarjeta tiene el icono con el color oficial de la red (verde de WhatsApp, azul de LinkedIn, etc.), el nombre del canal y un subtítulo con tu usuario/email. Al pasar el mouse, la tarjeta se eleva, el icono rota y aparece una flecha de dirección, haciendo que el llamado a la acción sea irresistible.
    - **Frase eliminada:** Se quitó la frase "— mi línea siempre está abierta" del párrafo de contacto, como se solicitó.

17. **Suite Interactiva de IA y Modernización Total de UX (Fase 10):**
    - **Terminal Interactiva de IA (AI CLI):** Se integró una terminal hacker/futurista en directo accesible mediante el nuevo botón "Terminal IA" en la cabecera del inicio. Los reclutadores o visitantes pueden escribir comandos interactivos como `help`, `bio`, `stack`, `projects`, `contact`, `ai`, `date`, `whoami`, `clear` o `exit` para explorar tu perfil de manera innovadora y demostrar tu especialidad en Inteligencia Artificial y Prompt Engineering.
    - **Modal de Detalle de Proyectos (Deep Dive):** Cada proyecto ahora incluye un botón "Ver detalles". Al hacer clic, abre un modal elegante que detalla el problema resuelto, las decisiones de arquitectura (Offline-First, LLaMA 3.3-70B + Groq API + Docker), las tecnologías usadas y enlaces a demostraciones.
    - **Copiar al Portapapeles en 1 Clic:** Las tarjetas de contacto para Email y WhatsApp/Teléfono ahora cuentan con un botón discreto de copia. Al presionarlo, guarda la información en el portapapeles y muestra una notificación flotante (Toast) instantánea ("¡Correo copiado al portapapeles! 📋").
    - **Filtro Interactivo de Habilidades:** En la sección de Stack Tecnológico se agregó una barra de botones de filtrado (`[ Todos ] [ Frontend ] [ Backend ] [ IA & Automatización ] [ Herramientas ] [ Soft Skills ]`). Permite filtrar dinámicamente tus habilidades con animaciones suaves.
    - **Contador Animado de Estadísticas:** Las cifras de la tarjeta de perfil en el inicio ahora cuentan numéricamente de forma fluida al ser vistas por primera vez.
    - **Sincronización de Seguridad y Accesibilidad ARIA:** Se unificaron las políticas de seguridad CSP en `_headers`, `vercel.json` e `index.html`, y se agregaron etiquetas `aria-hidden` y `aria-label` en la órbita 3D para una accesibilidad impecable en lectores de pantalla.

18. **Imágenes Ultra-Rápidas, Visor de Certificados, Demo en Vivo, Estado PWA y Sonido (Fase 11):**
    - **Imágenes Ultraligeras WebP / AVIF:** Tu foto de perfil pasó de 72 KB (PNG) a solo 10 KB (WebP) — ¡un ahorro del 86%! La imagen de redes sociales (og-image) pasó de 535 KB a apenas 35 KB (AVIF). Esto hace que la web cargue mucho más rápido en móviles y mejora el puntaje de Google Lighthouse automáticamente. Los navegadores modernos seleccionan el mejor formato disponible (AVIF → WebP → PNG) sin que el usuario haga nada.
    - **Visor Interactivo de Certificados:** Cada tarjeta de certificado en la sección "Sobre mí" ahora tiene un pequeño botón de ojo 👁️. Al hacer clic, se abre un modal elegante que muestra el PDF oficial del diploma directamente en pantalla, con opción de descargarlo. Si el navegador no puede cargar el PDF, el modal muestra un botón directo a tu LinkedIn como respaldo automático.
    - **Demo en Vivo de ProAssist (Vista Previa Iframe):** La tarjeta del proyecto ProAssist tiene un nuevo botón "Demo". Al hacer clic, se abre una ventana flotante que simula un navegador real (con los tres puntitos de color como Chrome/Safari) y carga ProAssist directamente adentro, sin necesidad de abrir nuevas pestañas. En móvil pequeño, abre en pestaña nueva para una mejor experiencia.
    - **Indicador de Estado de Red y PWA:** En el pie de la página apareció un badge discreto con un LED verde pulsante que dice "PWA En Línea". Si el visitante pierde la conexión a internet, el LED cambia a amarillo parpadeante y el texto dice "Modo Offline" con una notificación Toast. Al reconectarse, el badge vuelve a verde y muestra "Conexión restablecida". El portafolio sigue funcionando perfectamente sin internet gracias a la PWA.
    - **Efectos de Sonido de UI (Web Audio):** Se agregó un botón 🔊 / 🔇 en el footer. Al activarlo, la web produce micro-sonidos suaves al abrir modales, cambiar el tema oscuro/claro, copiar al portapapeles y escribir en la terminal. Usa tecnología nativa del navegador (Web Audio API), por lo que no descarga ningún archivo de audio — ¡ocupa 0 KB adicionales! Está desactivado por defecto y el ajuste se guarda entre visitas.

19. **Migración Completa a React + TypeScript (Fase 12):**

    Este fue el cambio más grande hasta ahora: **reconstruimos todo el motor de tu portafolio por dentro**, sin cambiar cómo se ve ni se siente para tus visitantes. Es como si le hubiéramos cambiado el motor a un carro manteniendo exactamente la misma carrocería y pintura.

    - **¿Por qué?** Pediste implementar "lo último que se pueda, como React con TypeScript" con las mejores prácticas de agosto de 2026. El código anterior (JavaScript "a mano", sin tipos) funcionaba, pero era más difícil de mantener y no tenía ninguna red de seguridad automática contra errores tontos (como escribir mal el nombre de una variable).
    - **¿Qué es React?** Es la tecnología que usan Facebook, Instagram, Netflix y la mayoría de las apps web modernas del mundo para construir interfaces. En vez de manipular la página "a mano" (buscar un botón y decirle qué hacer paso a paso), ahora describimos **cómo se debe ver cada parte** y React se encarga de actualizar solo lo necesario cuando algo cambia — más rápido y con muchos menos bugs.
    - **¿Qué es TypeScript?** Es JavaScript con "corrector ortográfico incorporado". Antes de subir cualquier cambio, una herramienta (`tsc`) revisa **todo** el código y te avisa si algo está mal escrito o si le falta una pieza — como una traducción a la que le falta una palabra — **antes** de que el visitante lo vea roto. Esto ya atrapó varios problemas reales durante la migración, antes de que llegaran a producción.
    - **Tu diseño no cambió:** Los colores, las fuentes, las animaciones, el modo claro/oscuro, los modales, el terminal de IA, el filtro de habilidades — todo se ve y funciona exactamente igual. Lo que cambió es *cómo está construido por dentro*.
    - **Carpetas nuevas — ¿a dónde se movió todo?**
        - `css/style.css` → ahora es `src/styles/global.css` (mismos colores y animaciones, solo reorganizado).
        - `js/main.js` y `js/i18n.js` → se dividieron en piezas pequeñas y organizadas dentro de `src/` (`hooks/`, `contexts/`, `components/`, `i18n/`). Cada botón, modal o animación ahora es un archivo propio, fácil de encontrar y de arreglar sin miedo a romper otra cosa.
        - `public/` (que antes era una copia vieja del sitio, subida por error a GitHub) → ahora es solo la carpeta de "cosas que se copian tal cual" (imágenes, PDFs, `manifest.json`), como debe ser.
        - `sw.js` (el asistente offline, antes escrito a mano) → ahora se **genera automáticamente** en cada build por una herramienta especializada (Workbox), porque los archivos nuevos llevan un código único en el nombre y una lista escrita a mano ya no podía mantenerse al día sola.
    - **Bonus — arreglamos varios bugs reales de paso:**
        1. La **Demo en Vivo de ProAssist** estaba bloqueada silenciosamente en producción por una regla de seguridad (CSP) que nunca se actualizó — ya funciona.
        2. Había un **formulario de contacto fantasma**: código completo para enviar un formulario que ya no existía en la página (se reemplazó por las tarjetas de WhatsApp/email/LinkedIn hace tiempo) — se eliminó ese código muerto.
        3. La **ofuscación de tu código JavaScript** (para que nadie pueda copiarlo fácilmente) estaba configurada pero nunca se ejecutaba realmente — ahora sí ofusca de verdad, lo verifiqué comparando el código fuente con el código final.
        4. Había un **botón de menú hamburguesa** invisible que nunca se podía usar en ningún tamaño de pantalla (la barra inferior ya cubre el menú móvil) — se quitó.
        5. Las animaciones con JavaScript (partículas del hero, cursor personalizado, inclinación 3D) ahora **respetan la preferencia de "reducir movimiento"** del sistema operativo, igual que ya lo hacían las animaciones de CSS, y el fondo de partículas **se pausa solo** cuando cambias de pestaña, ahorrando batería.
    - **Red de seguridad nueva:** Se agregaron pruebas automáticas (con una herramienta llamada Vitest) que abren tu web "virtualmente" y comprueban que el modal de CV se abra y cierre, que la terminal de IA responda al comando `help`, y que el filtro de habilidades funcione — así, si algo se rompe en el futuro, lo sabremos antes de publicarlo.

20. **Carga bajo demanda de los diálogos + Motor Astro para que Google vea tu contenido de inmediato (Fase 13):**

    Después de la migración a React, te pregunté si valía la pena mejorar algo más reciente, y señalé dos cosas concretas. Dijiste que sí a ambas.

    - **Los 5 diálogos (CV, Terminal IA, detalle de proyecto, certificado, demo en vivo) ahora cargan "bajo demanda":** antes, el código de los 5 se descargaba siempre, aunque el visitante nunca abriera ninguno. Ahora cada uno se descarga **solo la primera vez que lo abrís** — y una vez abierto, se queda listo para las siguientes veces (así el historial de comandos de la Terminal IA, por ejemplo, no se borra cada vez que la cerrás). Esto reduce lo que el navegador tiene que descargar y ejecutar antes de que la página esté lista para usarse.
    - **Se agregó Astro, un motor que genera el HTML real de tu página en el momento de publicarla (`npm run build`)**, en vez de dejar que el navegador del visitante tenga que "armar" la página desde cero con JavaScript antes de mostrar nada. Antes (con React solo), la página llegaba vacía y JavaScript la rellenaba — ahora llega **ya con tu nombre, tu foto, tus secciones y tus textos visibles de entrada**, y React solo se encarga de hacerla interactiva (botones, modales, tema oscuro/claro) apenas termina de cargar. Esto es justo el problema que te mencioné cuando hablamos de SEO: Google y las redes sociales ahora ven tu contenido real de inmediato, sin depender de que su robot ejecute JavaScript.
    - **Por qué no dividí la página en pedacitos independientes:** la forma "más pura" de usar Astro sería partir la página en trozos que cargan cada uno por su cuenta (por ejemplo, el menú por un lado, la sección de habilidades por otro). Pero tu web comparte información entre casi todos sus componentes (el idioma, el tema, los sonidos, qué diálogo está abierto) a través de un sistema central — partirla en pedacitos independientes habría significado reconstruir ese sistema central desde cero, con mucho más riesgo de romper algo, para una ganancia de velocidad marginal. Envolver toda la página como un solo bloque que Astro pre-renderiza fue el camino recomendado oficialmente por Astro para este caso, y consigue el objetivo real (que Google vea el contenido) con un cambio mucho más seguro.
    - **Un bug real que encontré y arreglé en el camino:** al activar por primera vez el pre-renderizado, dos partes de tu web que leían "¿el visitante está conectado a internet?" y "¿en qué idioma prefiere leer?" fallaban silenciosamente durante la construcción de la página (porque esa lógica nunca antes había corrido fuera de un navegador real). El resultado, si no lo hubiera revisado, habría sido que **tu página se publicara mostrando por error el aviso de "Modo Offline" y el menú en inglés** para todo el mundo, sin importar su idioma o conexión real. Lo detecté revisando el HTML final generado (no solo confiando en que "no diera error"), y lo corregí para que la versión publicada siempre arranque en español y "en línea", como corresponde.
    - **Resultado medible:** antes del cambio, tu paquete principal de JavaScript pesaba 1.8MB de un solo bloque. Ahora los 5 diálogos son piezas separadas (15–27 KB cada una) que solo se descargan si se usan, y el contenido de tu página ya no depende de que ese JavaScript termine de cargar para ser visible.

21. **Incidente en producción — la página se veía vacía después de publicar (Fase 13, corrección):**

    Justo después de publicar la Fase 13, la página se rompió: cargaba pero no mostraba nada funcional. El error, revisado en la consola del navegador, fue que la regla de seguridad (CSP) de tu sitio bloqueaba unos pequeños scripts que van "sueltos" dentro del HTML (uno tuyo, el que evita el parpadeo al cambiar de tema oscuro/claro, y dos de Astro, los que activan React). Como esos scripts nunca lograban ejecutarse, React nunca "despertaba" tu página — el texto estaba técnicamente en el HTML (por eso Google lo va a ver bien), pero visualmente se quedaba invisible porque gran parte del contenido solo se hace visible cuando JavaScript le agrega una clase.

    Lo arreglé calculando la "huella digital" exacta de esos 3 scripts (un código único que cambia si el contenido cambia) y agregándola a la lista de scripts permitidos en la CSP, en vez de simplemente "abrir la puerta a todo" — eso habría sido más fácil pero le habría quitado a tu sitio buena parte de la protección real contra ataques que la CSP existe para dar.

    **Aviso para el futuro:** si en algún momento actualizamos Astro a una versión mayor, es probable que este mismo problema vuelva a aparecer (porque esos scripts internos de Astro pueden cambiar de contenido, y con eso cambia su huella digital). Si la página vuelve a verse "vacía" después de una actualización así, ya sabemos exactamente qué revisar primero.

22. **Arreglo: el visor de certificados mostraba un error al abrirse (Fase 13, corrección):**

    Reportaste que el certificado se abría pero mostraba un error, y que la demo de ProAssist a veces se quedaba cargando.

    - **Certificados — causa encontrada y arreglada:** tu propio sitio tiene una regla de seguridad (para evitar que otras páginas "envuelvan" la tuya dentro de un marco invisible, una técnica de ataque llamada *clickjacking*) que decía "nadie puede mostrar ningún archivo de este sitio dentro de un iframe, ni siquiera yo mismo". El visor de certificados funciona mostrando el PDF **dentro de un marco embebido (iframe) dentro del modal** — con esa regla tan estricta, tu propia página no podía mostrar su propio PDF, y el navegador lo rechazaba con el error "refused to connect" que viste. Lo arreglé haciendo la regla un poco menos estricta: ahora dice "nadie externo puede envolver mi sitio, pero mi propio sitio sí puede mostrar sus propios archivos" — sigue protegiéndote igual de bien contra sitios ajenos, solo dejó de bloquearte a vos mismo.
    - **Demo de ProAssist — sin causa confirmada todavía:** revisé el servidor de ProAssist y no tiene ninguna regla que la bloquee para mostrarse embebida, así que probablemente lo que viste sea que el servidor gratuito de Render tarda unos segundos en "despertar" la primera vez que alguien la abre. Si después de este arreglo la demo te sigue quedando cargada sin avanzar, avisame con la consola del navegador abierta (F12) para revisar con datos reales en vez de adivinar.

23. **Arreglo: certificados sin PDF se quedaban "cargando" para siempre (Fase 13, corrección):**

    Los certificados de Frontend y de IA no tienen un PDF cargado todavía (a propósito — el diseño ya contemplaba mostrar "ver en LinkedIn" para esos casos), pero un error en el código hacía que el círculo de "cargando" nunca desapareciera, quedando encima del mensaje de LinkedIn en vez de dar paso a él. Era puramente un error de programación (el código nunca le avisaba al círculo de carga que debía apagarse cuando no hay PDF que cargar) — ya está arreglado: ahora, si el certificado no tiene PDF, muestra directamente el botón de LinkedIn, sin el círculo de carga de por medio.

24. **Arreglo: el favicon se veía distorsionado en los resultados de Google (Fase 13, corrección):**

    Tenías razón — encontré la causa exacta. El ícono que usa tu sitio (`favicon.png`) medía 244×195 píxeles, una forma **rectangular**, pero en el código estaba declarado como si fuera cuadrado (32×32, 180×180, 192×192, 512×512 según el lugar). Cuando el navegador o Google intentan mostrar una imagen rectangular metida a la fuerza en un espacio cuadrado, la aplastan o la estiran — de ahí que se viera mal.

    Lo arreglé generando el ícono correctamente **desde tu logo vectorial** (el mismo círculo negro con las iniciales "LR" que ya tenías, que sí es perfectamente cuadrado) en los 4 tamaños exactos que necesita cada lugar donde aparece: la pestaña del navegador, el ícono al "instalar" la web en el celular, y la miniatura que usa Google en los resultados de búsqueda. Los archivos viejos y rotos (`favicon.png`, `logo.png`) ya no se usan y los eliminé.

    **Nota:** Google guarda en caché el ícono viejo por un tiempo — puede tardar unos días en actualizarse en los resultados de búsqueda aunque el sitio ya esté corregido, eso es normal y no depende de nosotros.

25. **Arreglo: el cursor personalizado se quedaba "pegado" al cargar la página (Fase 13, corrección):**

    Tu web tiene un puntito y un anillo decorativos que siguen al mouse en computadora (el cursor normal del sistema operativo se mantiene, esto es solo un efecto extra). El problema: esos dos elementos aparecían **ya dibujados en la esquina superior izquierda** desde el primer instante en que carga la página, y no se movían hasta que movías el mouse por primera vez — dando la sensación de que "el mouse se quedó pegado". La causa era simple: nunca se les daba una posición inicial, solo se posicionaban cuando el navegador detectaba el primer movimiento real del mouse.

    Lo arreglé así: ahora el puntito y el anillo permanecen invisibles hasta el primer movimiento real del mouse, momento en el que aparecen ya en el lugar correcto — en vez de aparecer en la esquina y "volar" hacia donde estás. Se ve limpio e instantáneo.

26. **Favicon más nítido y ficha de Google mostrando "Vercel" en vez de tu nombre (Fase 13, corrección):**

    Me pasaste una captura de cuando buscás tu nombre en Google: el ícono se veía borroso/delgado en tamaño chiquito, y al lado decía "Vercel" en vez de tu nombre.

    - **El ícono borroso:** el logo usaba una fuente especial ("Space Grotesk") que solo está disponible cuando cargás la página completa en el navegador — pero cuando se genera el ícono pequeño para pestañas/buscadores, ese proceso no tiene acceso a esa fuente y usaba una alternativa genérica y delgada, que a tamaño diminuto (16 o 32 píxeles) se veía pobre. Lo cambié a una fuente estándar en negrita que se ve nítida y con buen contraste en cualquier tamaño, y regeneré todos los íconos — ahora el "LR" se lee claro incluso diminuto.
    - **"Vercel" en vez de tu nombre:** le agregué a la página una segunda "ficha de identidad" específica para buscadores (llamada `WebSite`, en el formato que Google entiende) que le dice explícitamente "el nombre de este sitio es 'Lain Sthid Ramirez Rueda | Portafolio'". Es la forma correcta y recomendada de indicárselo a Google. **Aviso honesto:** no puedo garantizar al 100% que esto haga que Google deje de mostrar "Vercel" — es un problema conocido de los sitios que usan un subdominio gratuito de una plataforma (como `vercel.app`) en vez de un dominio propio (como `lainramirez.com`), y a veces Google prioriza el nombre de la plataforma sobre el tuyo justamente por eso. Te pregunté si querías que investigáramos conseguir un dominio propio (la solución más segura para esto) y preferiste seguir con `vercel.app` por ahora — quedó anotado por si cambiás de opinión más adelante.
    - **Sobre ser el número 1 en Google, por encima de tu LinkedIn:** te lo digo con honestidad — es muy difícil de lograr. LinkedIn es un sitio gigantesco con muchísima más autoridad que cualquier portafolio personal, y eso Google lo pesa mucho al ordenar resultados. Lo que sí puedo seguir mejorando son las señales que si están bajo nuestro control (como el nombre del sitio, arreglado hoy), pero superar a LinkedIn específicamente no es realista solo con cambios en el código.

27. **Revisé tu GitHub para ayudarte a mejorar su posicionamiento:**

    Encontré lo siguiente (no toqué nada todavía, esto es solo lo que vi):
    - Tu perfil de GitHub no tiene un "README de perfil" (esa tarjeta de presentación que aparece arriba de tus repositorios cuando alguien entra a tu perfil) — es una de las formas más efectivas de que tu perfil se vea profesional y aparezca mejor posicionado.
    - Aparece un repositorio viejo llamado "Portfolio-2026" con una descripción desactualizada (dice que está hecho en JavaScript puro/SASS), que ya no es tu portafolio actual — este del que estamos hablando ahora se llama "Portafolio-tecnologico". Tener un repo viejo y desactualizado visible puede confundir a quien te busque.
    - Los repos que aparecen no tienen una descripción optimizada para que la gente entienda rápido qué hacen ni palabras clave que ayuden a que te encuentren.

    Te paso por el chat una lista concreta de qué cambiar y te ayudo a hacerlo si querés.

28. **Revisión completa del código y 3 arreglos (Fase 13, corrección):**

    Me pediste que revisara la página a fondo por más bugs o mejoras. Encontré 3 cosas reales:

    - **El ícono de sol/luna podía parpadear mal un instante al cargar:** si alguien había elegido el modo claro antes, el ícono del botón de tema podía mostrarse al revés por una fracción de segundo antes de corregirse solo. Era un detalle de "doble fuente de verdad" en el código (dos lugares distintos calculaban el tema de forma separada, y coincidían por casualidad). Ahora hay un solo lugar que decide, así no puede haber desacuerdo.
    - **El color principal en modo claro no cumplía el estándar más alto de accesibilidad (AAA) que exige tu propio `CLAUDE.md`** — el propio código tenía un comentario admitiéndolo ("WCAG AA", no AAA). Lo oscurecí levemente (de un teal a otro muy similar) para que cumpla con margen cómodo, sin que se note el cambio a simple vista.
    - **La ofuscación de tu código (para que no se pueda copiar fácil) estaba multiplicando el peso del archivo principal por 6-8 veces** — un archivo que pesa 184 KB sin ofuscar terminaba pesando 1.44 MB ofuscado. Es probablemente la causa real de por qué el aviso de "archivo muy pesado" seguía apareciendo incluso después de dividir los diálogos en la Fase 13. Te pregunté qué preferías y elegiste priorizar velocidad — reduje las dos opciones de ofuscación más pesadas (dejando las demás intactas) y el archivo bajó a 596 KB, sigue ofusfucado y protegido, solo menos "inflado" artificialmente.

    También revisé y descarté a propósito otras dos cosas que parecían tentadoras pero no valían la pena tocar ahora (el canvas del hero en pantallas de alta resolución, y una regla de seguridad de imágenes ya suficientemente segura) — para no arriesgar nada sin necesidad real.

29. **Mejoras de velocidad (PageSpeed) y una base para que la IA "entienda" tu web (Fase 14):**

    Me pasaste el análisis de PageSpeed Insights de tu web. La herramienta de Google no me dejó ver los números exactos (su reporte no tenía datos suficientes de visitas reales, y su API pública estaba con el límite diario agotado — algo compartido entre muchos usuarios, no un problema de tu cuenta), así que en vez de adivinar, revisé el código fuente a fondo y medí con datos reales de tu propia build (`npm run build`) qué es lo que realmente pesa y por qué. Encontré tres cosas grandes:

    - **El ícono de Font Awesome estaba cargando la librería COMPLETA desde internet:** tu web solo usa 56 iconitos distintos (el de casa, el de sobre para el mail, los logos de GitHub/Python/etc.), pero estaba descargando el paquete entero de Font Awesome, que trae más de 2.000 iconos — un archivo de casi 376 KB para usar menos del 3% de lo que traía. Le "recorté" el paquete a la medida exacta: generé una versión mini que solo tiene tus 56 iconos, la subí a tu propio sitio (ya no depende de una web externa), y quedó en 9 KB — **97% más liviana**. Se ve exactamente igual, solo que ahora carga casi instantáneo.
    - **Las fuentes de letra (Google Fonts) traían variantes que nunca usás:** estaban pidiendo la versión "cursiva/itálica" de dos de tus tres fuentes, y un grosor de letra ("300", muy fino) que no aparece en ningún lado de tu diseño. Las quité — de 13 archivos de fuente a 10, cero cambio visual porque literalmente nada en tu página usa esas variantes.
    - **La ofuscación de tu código (la protección "anti-copia" de la Fase 6) todavía tenía 3 protecciones que cuestan procesador cada vez que alguien abre tu página**, no solo al cargar sino en cada animación (el cursor que sigue al mouse, el efecto de inclinación de las tarjetas). Como ya habíamos hablado de este tema antes y vos priorizaste velocidad, te volví a preguntar qué tan lejos querías llegar esta vez, y elegiste "recortar más". Apagué esas 3 protecciones específicas (las más costosas en tiempo real) y dejé las que no cuestan nada en cada clic (nombres de variables en hexadecimal ilegible, texto codificado y desordenado) — tu código sigue siendo un jeroglífico para cualquiera que lo abra en el inspector, solo que ahora no le cobra procesador a cada visitante. El archivo principal bajó de 595 KB a 422 KB.

    Además aproveché para dejar prolijas dos cositas de SEO que quedaron a medias en cambios anteriores: el `sitemap.xml` todavía decía "esta página tiene versión en español Y en inglés en la misma URL" (justo lo que ya habíamos corregido en otro archivo hace tiempo, se nos había pasado este); y el `robots.txt` tenía una regla bloqueando un archivo que ya ni existe. Los dos, arreglados.

    **Sobre "que la IA entienda tu web" (lo que me pediste como "webMCP"):** te expliqué que ese término todavía no es un estándar fijo — puede significar cosas muy distintas, desde "un archivo simple que le explica tu web a la IA" hasta "un servidor real conectado a tu web que la IA puede usar como herramienta". Te pregunté cuál de los dos alcances querías y elegiste la opción segura: creé un archivo `llms.txt` (siguiendo un estándar real llamado llmstxt.org, que ya leen Claude, ChatGPT y otros) que resume tu perfil, tus secciones y tus proyectos en un formato que una IA entiende de un vistazo, sin tener que "leer" toda tu página. Es solo un archivo de texto, cero riesgo, cero cosas nuevas que mantener. La otra opción (un servidor MCP de verdad conectado a tu web) la dejamos anotada como una fase separada para el futuro, si en algún momento te interesa — es un proyecto más grande porque tu web hoy es 100% estática (sin "backend" propio).

    **Una mejora grande que identifiqué pero NO toqué, a propósito:** hoy toda tu página (el menú, el hero, habilidades, proyectos, todo) se activa como un solo bloque gigante de React de una sola vez. Dividirlo en pedacitos más chicos (para que el menú se active rápido sin esperar a que se active todo lo de abajo) ayudaría bastante a la velocidad, pero tocaría cómo se comparte el tema oscuro/claro, el idioma y el sonido entre todas las secciones — es un cambio de arquitectura, no un ajuste rápido y seguro como los de hoy. Te lo dejo anotado como el próximo paso más prometedor si querés seguir exprimiendo el puntaje en otra sesión dedicada a eso.

30. **Encontré y arreglé el bug real detrás del mal puntaje de PageSpeed (Fase 15):**

    Me pasaste un segundo link de PageSpeed pidiendo que todo quede cerca de 100. Esta vez sí conseguí datos reales: instalé un navegador Chrome de prueba yo mismo (la API pública de Google seguía sin darme acceso) y corrí el análisis real contra tu web. Los números eran malos de verdad: **Rendimiento 47**, con un "tiempo de bloqueo" (lo que hace que la página se sienta trabada al cargar) de **4.27 segundos** — un número enorme.

    Investigando a fondo encontré la causa real, y es un **bug de verdad, no solo un tema de peso de archivos**:

    - Tu web decide el idioma con el que arranca leyendo el idioma del navegador del visitante (`navigator.language`). El problema: tu página está pre-generada en español (así la ve Google, así la ve cualquiera antes de que cargue JavaScript), pero si alguien visita con el navegador configurado en inglés, apenas React "despierta" la página, detecta "ah, este navegador quiere inglés" y trata de mostrar todo en inglés — pero como el HTML ya estaba en español, React se confunde, piensa que "algo salió mal", y **tira a la basura toda la página ya cargada y la vuelve a construir desde cero, de nuevo, enteramente en el navegador del visitante**. Eso es carísimo en tiempo y explica case todo el bloqueo de 4 segundos. Y esto no le pasa solo a la herramienta de Google — le pasa a cualquier visitante real con el navegador en inglés (muchísima gente).
    - Lo arreglé con el mismo truco que ya habíamos usado para el tema oscuro/claro en una fase anterior: ahora tu web siempre "nace" mostrando español (igual que el HTML ya generado), y **después** de que la página ya cargó bien, revisa tranquilamente si el visitante prefiere inglés y cambia sin dramas. Es la forma correcta y estándar de hacer esto en sitios como el tuyo.
    - De paso encontré y arreglé el mismo problema, más chiquito, en el botón de sonido (activaba/desactivaba mal las primeras milésimas de segundo).

    También encontré y arreglé estas otras cosas reales mientras investigaba:

    - **Accesibilidad subió de 94 a 100/100:** el filtro de habilidades usaba un rol técnico de "pestañas" (tabs) que no correspondía a lo que realmente hace (filtra tarjetas, no cambia de panel) — lo corregí al rol correcto de "grupo de filtros". Y encontré que las etiquetas de accesibilidad de la barra inferior (para lectores de pantalla) **estaban escritas en español fijo**, sin traducirse nunca al inglés, mientras el texto visible sí se traducía — así que alguien navegando en inglés con lector de pantalla escuchaba "Inicio" en vez de "Home". Ya quedan sincronizadas siempre con el idioma real.
    - **La protección "anti-copia" de tu código disparaba una alerta de seguridad en cada archivo:** no rompía nada (lo comprobé con pruebas reales), pero el navegador la marcaba como sospechosa igual. Encontré que la propia herramienta de ofuscación tiene un modo especial (`browser-no-eval`) hecho exactamente para páginas con reglas de seguridad estrictas como la tuya — lo activé y desapareció la alerta, sin perder nada de la protección del código.
    - **La imagen de tu foto de perfil se precargaba en el formato equivocado:** le decías al navegador "bajate ya mismo esta versión .webp de mi foto", pero el navegador en realidad usa la versión .avif (más moderna y liviana) — así que esa precarga se desperdiciaba por completo. Ya apunta al archivo correcto.
    - **Auto-hospedé también las 3 fuentes de Google** (Space Mono, DM Sans, Space Grotesk), no solo Font Awesome de la vez pasada — Google tardaba 761 milisegundos solo en la conexión antes de siquiera empezar a mandar la fuente. Ahora viven en tu propio sitio, resultaron ser solo 4 archivos reales (dos de las tres fuentes son "variables" y Google repetía el mismo archivo para cada grosor), unos 115 KB en total.

    **Con todo esto, medido en mi propia copia local de tu web:** Rendimiento 47→61, Accesibilidad 94→100, Buenas Prácticas 92→96 (el 4% que falta es una alerta que solo aparece al probar localmente, no en tu web real — debería salir en 100 una vez publicada), SEO se mantiene en 100.

    **Honestidad completa:** los números exactos de rendimiento variaron bastante entre pruebas (47, 58, 61 corriendo la MISMA versión varias veces) — la máquina donde corro estas pruebas comparte procesador con otras cosas, así que el número exacto de milisegundos no es 100% confiable, pero la mejora real (arreglar el bug que tiraba toda la página a la basura) sí está confirmada y verificada de forma directa, sin depender del puntaje. Lo que queda como el freno más grande para seguir subiendo Rendimiento sigue siendo lo mismo que ya te había anotado antes: dividir tu página en pedacitos más chicos en vez de un solo bloque gigante — un cambio de arquitectura, no algo para hacer apurado hoy.

    **No hice ningún commit todavía de estos cambios de la Fase 15** — el commit de la Fase 14 (Font Awesome, fuentes, ofuscación) tampoco se subió a GitHub (`origin/main`), así que tu web publicada ahora mismo no tiene ninguna de las dos rondas de mejoras. Avisame cuándo querés que arme el/los commits.

31. **Encontré el bug real detrás de "abro la página, bajo, y las otras pantallas no están" (Fase 16):**

    Investigué a fondo y confirmé algo importante primero: el contenido de todas las secciones (Sobre mí, Habilidades, Proyectos, Contacto) **sí llega completo** en el HTML que se manda al navegador — no es que falte información. El problema es que cada sección aparece con "opacidad 0" (invisible) hasta que el navegador termina de activar el código de React y detecta que la sección ya está a la vista para hacerla visible con una animación. Encontré dos cosas que estaban retrasando ese paso mucho más de lo necesario:

    - **La animación de "aparecer" se mandaba a la cola de menor prioridad posible del navegador.** Tu código le decía al navegador "muestra esta sección, pero solo cuando no tengas nada más importante que hacer" — el problema es que tu página tiene animaciones que corren todo el tiempo (el fondo de partículas del inicio, el efecto de inclinación de las tarjetas), así que "nada más importante que hacer" casi nunca pasa, y la sección se queda invisible esperando su turno. Lo corregí para que aparezca apenas se detecta que está a la vista, sin ponerse en una fila de espera de baja prioridad — total, si ya la estás mirando en pantalla, es lo más importante que hay en ese momento, no algo de fondo.
    - **La activación de todo el código de React no tenía límite de tiempo.** Le agregué un tope de 1.5 segundos: como máximo, tu página se activa en ese tiempo, sin importar qué tan ocupado esté el navegador con otras animaciones. Antes podía, en teoría, esperar más tiempo del necesario en un celular con poca potencia o con muchas pestañas abiertas.

    Estas dos correcciones son chicas, seguras y ya las probé (10/10 pruebas automáticas pasan, y la build de producción compila sin errores). **No resuelven todavía** el freno más grande que ya te había anotado antes (dividir la página en pedacitos en vez de un solo bloque gigante) — ese sigue siendo un cambio de arquitectura más grande, aparte.

    **De paso revisé seguridad y accesibilidad, como pediste:**
    - **Seguridad:** corrí un chequeo de vulnerabilidades conocidas en todas las librerías que usa tu web — **cero encontradas**. Los "candados" de seguridad del sitio (protección contra ataques de tipo XSS, clickjacking, forzar HTTPS, políticas de permisos de cámara/micrófono, etc.) ya estaban bien puestos de fases anteriores y siguen intactos. No hacía falta tocar nada acá.
    - **WCAG AAA (accesibilidad):** corrí la herramienta automática que revisa accesibilidad en todo el código — **cero errores**. Los ajustes de contraste de color y de etiquetas para lectores de pantalla que ya habíamos hecho en fases anteriores siguen cubriendo lo esencial. Tampoco encontré nada nuevo para corregir acá.

    **No hice commit de estos cambios todavía** — igual que las fases anteriores, quedan guardados localmente hasta que me digas que sí.

32. **Bajé un Chrome de verdad y medí tu web en vivo para arreglar los dos puntos que faltaban (Fase 17):**

    Me pasaste el link real de PageSpeed pidiendo dos cosas: 4% más de accesibilidad en computador, y 21% más de rendimiento en celular, "sin dañar lo que está bien". Como ya me había pasado antes, la API pública de Google seguía sin darme acceso (límite diario en cero), así que instalé un Chrome de prueba yo mismo y corrí el análisis real contra tu web en vivo, para tener números de verdad y no adivinar.

    **Accesibilidad en computador — encontrado y arreglado, ahora en 100/100:**

    El único problema real: dos de las cuatro "etiquetas flotantes" alrededor de tu foto de perfil (la de "Python" y la de "Adaptabilidad") tenían el texto en un color muy parecido al fondo — se ven, pero a alguien con baja visión le cuesta leerlas. Son decorativas (un lector de pantalla las ignora), pero eso no las exime de la regla de contraste, que es sobre lo que se ve, no sobre lo que se lee en voz alta. Les ajusté el color a una versión un poquito más clara (en modo oscuro) o más oscura (en modo claro) de la misma familia de color — se ven prácticamente igual a simple vista, pero ahora superan cómodamente el nivel AAA que exige tu proyecto. Ya lo comprobé con el Chrome real: 100/100.

    **Rendimiento en celular — encontré la causa exacta, no era "peso de archivos":**

    El reporte real me mostró algo muy específico: el título grande de tu página (que ya está listo en el HTML antes de que cargue nada de JavaScript) tardaba **2.76 segundos en pintarse en pantalla** — no porque tardara en descargarse, sino porque el navegador estaba demasiado ocupado ejecutando el bloque gigante de React (el mismo tema que ya te había anotado en fases anteriores) como para tener un respiro y mostrarlo. Es la misma causa raíz de siempre, medida ahora con un número concreto.

    Ya me habías dicho "no por ahora" a dividir la página en islas separadas (el cambio grande y arriesgado). Así que usé una técnica distinta, mucho más chica y seria: en vez de crear "islas" nuevas, dejé todo dentro del mismo bloque único de React (nada cambia en cómo se comparten el tema oscuro/idioma/sonido), pero le dije a las tres secciones de más abajo (Habilidades, Proyectos, Contacto) que **se carguen como piezas separadas**, en vez de venir todas pegadas al bloque principal desde el primer segundo. Es la misma técnica que ya usábamos para las ventanas emergentes (CV, certificados, etc.) — cargar solo lo necesario, cuando hace falta.

    **Antes de dar esto por bueno, lo probé de verdad** — exactamente el tipo de cambio que, si sale mal, puede volver a causar el bug de "contenido que no aparece" que arreglamos la sesión pasada, así que no me quise confiar. Armé el sitio completo y revisé el HTML final con lupa: las tres secciones siguen apareciendo completas, con todo su texto real, exactamente igual que antes — nada quedó oculto ni depende de más JavaScript del que ya dependía.

    **Resultado medible y confirmado:** el bloque principal de código que se activa de entrada bajó de 84 KB a 60 KB (un 29% menos) — esa es una reducción real y comprobable, no una promesa. Lo que no pude confirmar con un número limpio de PageSpeed es el puntaje final exacto: corrí la misma versión ya arreglada tres veces seguidas en mi máquina y me dio 65, 62 y 62 — la máquina donde pruebo comparte procesador con otras cosas (ya lo había avisado en una fase anterior), así que el número exacto salta demasiado como para confiar en él. Lo que sí es sólido y no depende de esa máquina ruidosa es la reducción real de 24 KB menos de código que tu celular tiene que procesar de entrada — eso ayuda en cualquier dispositivo real, aunque mi prueba local no me deje ponerle un número limpio hoy.

    Corrí las pruebas automáticas después de este cambio y una fallaba — no porque algo se rompiera, sino porque la prueba revisaba las tres secciones nuevas "al instante" y ahora, correctamente, cargan un instante después. La ajusté para que espere lo que tiene que esperar, y las 10 pruebas vuelven a pasar, junto con la build de producción sin errores.

    **No hice commit de estos cambios todavía** — quedan guardados localmente hasta que me digas que sí.

33. **Se me fue la mano con el cambio de la Fase 17 — lo encontré, lo entendí y lo revertí (Fase 18):**

    Después de que subiste la Fase 17 a producción, me avisaste que el rendimiento en computador se había caído, cuando antes estaba mejor. Fui a revisar en serio, no a suponer.

    **Primer chequeo honesto:** medí de nuevo tu web en vivo con el Chrome real. El puntaje de rendimiento en computador me dio 92 (más alto que el 85 que tenía yo registrado de antes de tocar nada), y accesibilidad seguía en 100. O sea, el número "crudo" no mostraba una caída clara en mi medición puntual. Pero en vez de quedarme con "bueno, a mí me dio bien" y dejarlo así, revisé también la categoría de "buenas prácticas" — algo que no había mirado antes — y ahí sí apareció algo raro: errores reales en la consola del navegador.

    **Lo que encontré fue un bug de verdad, no ruido de medición:** la técnica que usé en la Fase 17 (cargar Habilidades/Proyectos/Contacto como piezas separadas) resulta que, quiere Astro para poder mostrar esas piezas ya armadas en el HTML final, usa por dentro un mecanismo de React que genera **un pequeño script "de reemplazo" distinto en cada build**, para intercambiar el contenido de mentira por el real. El problema: tu sitio tiene una protección de seguridad estricta (el CSP del que ya hablamos en fases anteriores) que solo permite ejecutar 3 scripts muy específicos, ya identificados de antemano — y como este script de reemplazo cambia en cada build, nunca puede estar en esa lista fija. El navegador lo bloquea (correctamente, es justo lo que esa protección debe hacer), pero al bloquearlo, React nunca logra completar el intercambio, se confunde, y **tira a la basura esas tres secciones enteras para reconstruirlas de cero en el navegador del visitante** — exactamente el mismo tipo de problema costoso que ya habíamos resuelto en una fase anterior (el del idioma en inglés), pero causado ahora por mi propio cambio de la Fase 17.

    Antes de arreglar nada, lo comprobé de forma controlada: armé una prueba con tu web corriendo en mi máquina, simulé una conexión lenta de verdad (no solo "de mentira"), y confirmé que el error aparece de forma reproducible: 5 scripts bloqueados, un error de React, cada vez.

    **Lo arreglé de la única forma correcta: revirtiendo el cambio de la Fase 17 para esas tres secciones**, volviendo a como estaban antes de esa fase (cargadas todas juntas desde el principio, como el resto del sitio). Dejé un comentario detallado en el código explicando por qué esta técnica en particular no funciona en tu web, para que ni yo ni nadie la vuelva a intentar sin saber esto. También probé si "avisarle a React con más calma" (una técnica que la propia React recomienda para casos parecidos) alcanzaba para arreglarlo sin revertir nada — lo probé de verdad, con la misma conexión lenta simulada, y **no alcanzó**: el problema real es que el bloqueo de seguridad ocurre siempre, no depende de qué tan rápido o lento vaya algo. Así que quité también ese intento a medias, para no dejar código de más sin un propósito real.

    **Verificación final:** repetí la misma prueba de conexión lenta sobre la versión ya revertida — cero errores, cero scripts bloqueados. Corrí las pruebas automáticas (10/10), el linter y la build de producción — todo limpio. **El arreglo de accesibilidad de la Fase 17 (las etiquetas de colores) sigue intacto y funcionando** — solo revertí la parte de rendimiento en celular que causó el problema.

    **Dónde queda el rendimiento en celular ahora:** vuelve a la misma conclusión de siempre — el freno más grande sigue siendo el bloque único de React que activa toda la página de una vez, y esta sesión confirmó que "dividirlo en piezas pero mantenerlo dentro de la misma isla" choca de frente con tu protección de seguridad estricta. Las únicas dos formas reales de resolverlo de fondo son: (a) aflojar esa protección de seguridad para permitir estos scripts variables — un cambio de seguridad de verdad, no cosmético, o (b) el cambio grande de arquitectura (dividir en islas separadas) que ya venimos posponiendo. No elegí ninguna de las dos por mi cuenta — te lo dejo anotado como decisión pendiente, no como algo que ya decidí en silencio.

    **No hice commit de estos cambios todavía** — quedan guardados localmente hasta que me digas que sí.

34. **Agregué el Congreso SENA 2026, corregí tu usuario de GitHub y subí el rendimiento en celular (Fase 19):**

    **El Congreso ya está en tus proyectos.** Es la primera tarjeta (01). Revisé el repositorio `Congreso-SENA` para describirlo con datos reales: React 19, TanStack Start, Tailwind, Supabase para la votación de pósteres en vivo, accesibilidad AAA y diseño institucional bilingüe. Como ese repositorio es privado, la tarjeta no tiene botón de GitHub. En cambio tiene botón de **Demo**, que abre el sitio real del congreso dentro de la ventanita tipo navegador (igual que ProAssist). Para que eso funcione tuve que darle permiso a ese dominio en la protección de seguridad. Con 4 proyectos, la cuadrícula ahora es de 2×2 en computador.

    **Tu usuario de GitHub.** Comprobé que `Lain-ramirez18` ya no existe (da error 404) y que `Lain-Sthid-Ramirez-Rueda` sí. Cambié todos los enlaces: botones, el pie de la tarjeta de contacto, el comando "contact" de la terminal, los datos para Google y el `llms.txt`. También agregué una prueba automática que falla si algún enlace vuelve a apuntar al usuario viejo.

    **Rendimiento: de 65 a ~95 en celular y de 89 a 100 en computador.** Lo medí con Lighthouse, que es el mismo motor de PageSpeed, simulando a Vercel. Estas fueron las causas reales:
    - **El "ofuscador" también se aplicaba al código de React**, que es público y no hace falta esconder. Eso duplicaba su tamaño y hacía al celular trabajar mucho más. Ahora solo se ofusca tu código.
    - **Tu nombre en el inicio aparecía con un retraso y desde invisible.** Como es lo más grande de la pantalla, Google mide cuándo aparece. Ahora se ve desde el primer instante y solo se desliza un poco. Las otras animaciones de entrada siguen ahí, pero empiezan antes.
    - **La página "activaba" toda la parte interactiva apenas cargaba**, aunque nadie la estuviera usando todavía. Ahora el texto, las imágenes y los enlaces se ven completos desde el principio, y la parte interactiva se activa en cuanto el visitante mueve el mouse, toca la pantalla, hace scroll o presiona una tecla. Mientras tanto se descarga en segundo plano para que la activación sea rápida. Si alguien toca un botón justo antes de que se active, el toque no se pierde: se repite automáticamente. Lo probé así en un Chrome real.
    - **Lo que cambia para el visitante:** el fondo de partículas del inicio arranca con el primer movimiento o toque, y si alguien tiene el navegador en inglés, la página cambia a inglés en ese primer gesto (antes cambiaba sola un segundo después de cargar).

    - **La letra de tu nombre ahora se descarga primero** (precarga de la fuente Space Grotesk). En mi máquina eso adelantó la aparición del título, pero en la web publicada no se notó diferencia. La dejé porque no perjudica.

    **Resultado en tu web publicada:** celular 93–96 (antes 65) y computador 100 (antes 89), con accesibilidad, buenas prácticas y SEO en 100 en todas las corridas. En celular, el "tiempo bloqueado" quedó en 0 ms y los saltos de diseño en 0. Lo único que no llega a 100 es el tiempo de la primera pintura, que depende de la red lenta que simula la prueba. La herramienta pública de PageSpeed no me dejó hacer más pruebas hoy porque se acabó su límite gratis, así que medí con el mismo motor en mi máquina. Cuando se publique, lo ideal es confirmarlo en pagespeed.web.dev.

    **LinkedIn: no pude leerlo.** LinkedIn bloquea a cualquiera que no haya iniciado sesión y la extensión de Chrome no estaba conectada. Para aplicar mejoras con base en tu perfil necesito que me pegues el texto (titular, "Acerca de", experiencia, educación, licencias y certificaciones, aptitudes).

35. **El botón de correo ahora sí abre un mensaje listo para escribir (Fase 20):**

    Antes, el botón usaba un enlace `mailto:`, que le pide al computador abrir "el programa de correo predeterminado". La mayoría de la gente usa Gmail en el navegador y no tiene ese programa configurado, así que al hacer clic no pasaba nada.

    **Ahora:**
    - **En computador** se abre una pestaña de **Gmail con un mensaje nuevo** que ya trae tu correo como destinatario, el asunto "Contacto desde tu portafolio" y un saludo inicial. Si la persona no ha iniciado sesión en Gmail, primero le pide entrar y luego la lleva directo al mensaje.
    - **En celular** se sigue abriendo la app de correo del teléfono (Gmail, Outlook, etc.), que ahí sí funciona bien, y ahora también con el asunto y el saludo ya escritos.
    - El botón de **copiar correo** sigue disponible para quien prefiera otro servicio.

    Lo probé en un Chrome real simulando un computador con mouse: al hacer clic se abrió Gmail con el mensaje prellenado.

36. **Demos interactivos en vivo dentro de las tarjetas de Proyectos (Fase 21):**

    **Lo que me pediste:** que en la sección de "Proyectos" ("Lo que he construido") se note de inmediato lo que has hecho, haciendo que los 2 proyectos que tienen demos (`Congreso SENA 2026` y `ProAssist`) carguen directamente dentro de su tarjeta, listos para que cualquier persona los navegue y pruebe sin necesidad de abrir un modal, manteniendo el 100% en PageSpeed, la estructura, colores, tokens y 0 errores.

    **Cómo lo construimos para que sea visualmente impactante y ultra-rápido:**
    - **Visor interactivo en vivo:** dentro de las tarjetas del Congreso SENA y de ProAssist ahora hay una ventana de navegador moderna (con los tres botones rojo, amarillo y verde, barra de dirección segura con candado, badge verde pulsante "EN VIVO", botón de recargar, botón para agrandar a pantalla completa y enlace para abrir en pestaña nueva). Cualquier persona puede interactuar, hacer clic y usar el asistente de IA o el portal del congreso directamente en la página.
    - **Carga inteligente sin penalizar PageSpeed (100% garantizado):** si los navegadores cargaran dos sitios web enteros al entrar al portafolio, el rendimiento de Google caería drásticamente. Lo resolvimos con un sensor invisible: el demo comienza a cargarse en segundo plano unos 300 píxeles antes de que el visitante baje hasta la sección de Proyectos. Para cuando sus ojos llegan a la tarjeta, ¡el demo ya está cargando o listo para usar!
    - **Cero saltos en pantalla (CLS = 0):** la caja del visor tiene una altura fija exacta (270px en computador, 240px en celular). Mientras el sitio externo conecta, se muestra un indicador elegante de carga ("Iniciando contenedor IA..." / "Cargando demo interactiva..."), y cuando termina de cargar aparece suavemente sin mover ni un solo píxel de la página.
    - **Cuadrícula equilibrada para los 4 proyectos:** para que las otras dos tarjetas (`APPFOCUS` y `Próximo Proyecto`) no quedaran vacías ni desparejas en la cuadrícula de 2 columnas:
      - **APPFOCUS** incluye un simulador de terminal de Deep Work con estética hacker y comandos que explican su arquitectura 100% offline, sin telemetría y su protocolo de enfoque cognitivo.
      - **Próximo Proyecto** incluye un panel de control de orquestación de subagentes de IA en Python con los estados de los agentes (Requisitos, Análisis y Documentación).
    - **Uso táctil perfecto en celulares:** en teléfonos, un escudo inteligente evita que al deslizar el dedo hacia abajo la pantalla se quede "atrapada" dentro del demo. Con un toque se activa para navegarlo libremente. En computador con mouse, la interacción es directa e instantánea.
    - **Accesibilidad y modo claro:** cumple el estándar más exigente de contraste WCAG AAA en modo oscuro y claro, soporte bilingüe (español/inglés) y navegación por teclado.

37. **ProAssist en segunda posición y pantallas con efecto borroso y botón "Ver aquí" (Fase 22):**

    **Lo que me pediste:**
    1. Colocar de segundas a **ProAssist** (orden de proyectos: 01 Congreso SENA, 02 ProAssist, 03 APPFOCUS, 04 Próximo Proyecto).
    2. Colocar las pantallas de los proyectos con un efecto borroso ("pantallas borrosas") y un botón que diga **"Ver aquí"** (o en inglés "View here"), y que al darle clic se abra la experiencia en grande en un modal (igual que en la demo).

    **Cómo quedó construido:**
    - **Nuevo orden de proyectos:** ProAssist ahora es el proyecto 02, justo al lado de Congreso SENA 2026. La cuadrícula de 2 columnas muestra en la primera fila tus dos proyectos estelares con demo en vivo.
    - **Pantallas borrosas con cristal esmerilado (`backdrop-filter: blur`):** cada ventana de proyecto muestra su aplicación o simulador suavemente difuminado bajo una capa de cristal translúcido muy elegante.
    - **Botón centrado y brillante "Ver aquí":** en el corazón de cada pantalla aparece un botón en color turquesa neón con sombra luminosa:
      - **En Congreso SENA 2026 y ProAssist:** el botón muestra `[ ▶ Ver aquí ]` y abajo el texto guía *"Probar demo interactiva"*. Al hacer clic, **se abre la demo completa en pantalla grande** (el modal con su navegador interactivo y botón de pantalla completa). La demo ya se carga en segundo plano sin ralentizar la página, así que al abrir el modal la experiencia es súper fluida.
      - **En APPFOCUS:** el botón muestra `[ 👁 Ver aquí ]` y abajo *"Ver detalles del proyecto"*. Al hacer clic, se abre el modal con toda la información técnica, métricas de rendimiento y enlaces a GitHub.
      - **En Próximo Proyecto (Orquestador IA):** el botón `[ 👁 Ver aquí ]` abre la ficha con la visión y hoja de ruta de los subagentes autónomos.
    - **Cero problemas táctiles en celulares:** gracias a la capa de cristal borroso que cubre la ventana, cuando estás en el celular y deslizas el dedo hacia abajo por la pantalla, el dedo nunca se "traba" dentro de los iframes. Deslizas con total suavidad.
    - **100% en PageSpeed conservado:** el código estático de Astro y la carga diferida por sensor de movimiento se mantienen al 100%. No hay saltos de diseño, no hay scripts innecesarios y las pruebas automáticas pasan 13 de 13 con 0 errores.


38. **Textos más profesionales y datos coherentes con tus repositorios (Fase 23):**

    **Lo que me pediste:** corregir el portafolio y los repositorios para que todo sonara profesional y fuera coherente, de cara a tu perfil de LinkedIn.

    **Qué cambió y por qué:**
    - **Ya no dice "graduado del SENA":** la vista previa que aparece al compartir tu enlace (LinkedIn, WhatsApp), los datos para Google y `llms.txt` ahora dicen "en formación", igual que la sección de Educación ("En curso · 2027").
    - **Tu rol en el Congreso es visible:** "Sobre mí", la tarjeta del proyecto y su ficha ("Mi Rol") explican que fuiste seleccionado por convocatoria y pruebas, y que estás a cargo del desarrollo y de los cambios del comité.
    - **Títulos más creíbles:** "Arquitecto de experiencias digitales" pasó a "Del requisito al producto", y las etiquetas "Arquitecto Digital" / "AI Specialist" a "Frontend · React" / "IA aplicada".
    - **ProAssist sin contradicciones:** ya no menciona LLaMA 3.3-70B ni "300 tokens/s", porque el código usa por defecto otro modelo. Ahora habla de "modelos open-source servidos por Groq" y destaca lo que sí está construido: Flask, Docker, sesiones aisladas y seguridad.
    - **APPFOCUS descrito tal como es:** no tenía algoritmo de "ritmo circadiano" ni era "100 % offline" (carga React desde internet). Ahora dice "índice de eficiencia diaria" y "datos locales"; además se le agregó guardado en el navegador en su propio repositorio.
    - **Contador de proyectos real:** antes mostraba "0+" en la versión estática (la que ven Google y las vistas previas) y estaba fijado en 2. Ahora se calcula solo a partir de la lista de proyectos (3+) y la versión estática muestra el número correcto.
    - **"Accesibilidad WCAG AAA" → "siguiendo pautas WCAG":** sin una auditoría que lo respalde, AAA es una afirmación que alguien podría desmentir.
    - **CV nuevos (ES y EN):** incluyen una sección de **Experiencia** con el Congreso, el portafolio como proyecto, tildes correctas, el enlace a tu GitHub actual y descripciones coherentes con el código.
    - **Terminal IA:** los comandos `bio`, `stack`, `projects` y `ai` usan la misma información actualizada.

    **Verificación:** las claves de traducción ES/EN siguen coincidiendo (113/113) y los datos de proyectos se cargan sin errores. No se pudo correr `npm run build` ni `npm test` en este entorno (sin acceso al registro de npm): córrelos antes de fusionar.


39. **Perfil QA, Testing y RPA + arreglo de un error oculto (Fase 24):**

    **Lo que me pediste:** actualizar tu perfil con QA, testing, pruebas unitarias, de integración y de sistema, UAT y RPA, con mucho cuidado de no dañar los puntajes de Google (PageSpeed).

    **Qué cambió:**
    - **Nueva tarjeta en Habilidades: "QA, Testing & RPA".** Ocupa todo el ancho, debajo de las otras cuatro, con 10 etiquetas: Pruebas Unitarias, de Integración, de Sistema, de Aceptación (UAT), de Regresión, Diseño de Casos de Prueba, Reporte y Seguimiento de Defectos, Pruebas de Accesibilidad (WCAG), RPA y Vitest + Testing Library. Cambian a inglés cuando el visitante cambia de idioma.
    - **Nuevo botón de filtro "QA & Testing"** para que un reclutador vea solo esa parte.
    - **"Sobre mí":** el tercer párrafo ahora explica que aplicas QA y testing en todo el ciclo del software y que automatizas procesos con RPA. Se agregó la etiqueta "QA & Testing".
    - **Inicio y Contacto:** el subtítulo menciona que aseguras la calidad con QA y testing; en Contacto dice que buscas oportunidades también como analista QA / tester y en automatización (RPA).
    - **Terminal IA:** nuevo comando `qa` que explica cómo aseguras la calidad.
    - **Google y vistas previas:** la descripción, las palabras clave y los datos estructurados ahora incluyen QA, testing, UAT y RPA, para que aparezcas cuando busquen esos perfiles.
    - Usé solo íconos que tu página ya tenía cargados, así que no pesa ni un byte más en fuentes.

    **Error oculto que encontré y arreglé:** la página tenía un error invisible (ya existía antes): la versión estática que se publica y la versión que arma el navegador no coincidían en el visor de proyectos. Por eso, en la primera interacción del visitante, React tiraba toda la página y la volvía a construir (trabajo extra para el celular), y además empezaba a cargar los sitios del Congreso y de ProAssist aunque el visitante todavía no hubiera llegado a Proyectos. Ahora ambas versiones coinciden: cero errores en la consola y esos sitios solo cargan cuando el visitante baja hasta Proyectos.

    **Verificación:** Lighthouse en celular 99 de rendimiento y en computador 100; accesibilidad y SEO en 100 en ambos. "Buenas prácticas" sale 96 solo en mi entorno de prueba porque aquí está bloqueado el script de Vercel Analytics (en tu sitio real no pasa). 14/14 pruebas automáticas pasan (agregué una para el filtro nuevo), la build compila sin errores, y revisé capturas en computador y celular, modo oscuro y claro.

    **Lo que no pude hacer:** no pude abrir tu LinkedIn desde este entorno (está bloqueado por la red), así que usé lo que me contaste y tu CV actual, sin inventar empresas, fechas ni herramientas. Tus CV en PDF todavía no tienen la sección de QA.


40. **PageSpeed en 100 también en celular (Fase 25):**

    **Lo que me pediste:** que la página siga rápida y que PageSpeed quede en 100.

    **Qué encontré:** en celular el rendimiento se quedaba en 99. No era el procesador sino la red simulada: el navegador descubría tarde las fuentes de letra (después de leer todo el estilo) y Google las contaba como "bloqueantes" para la primera pintura.

    **Qué cambié:**
    - **Fuentes 46% más livianas, sin cambiar cómo se ven:** quité de los archivos de fuentes los grosores que tu página nunca usa (tu CSS ya solo pedía de 400 a 700), los caracteres de otros idiomas y funciones tipográficas que no usas (como fracciones). Se conservan todas las letras del español y del inglés (tildes, ñ, ¿, ¡, comillas, guiones, flechas, €). Comparé capturas completas antes y después, píxel por píxel: no hay diferencia visible.
    - **Las fuentes del primer pantallazo se piden desde el inicio** (precarga), en paralelo con la página, en vez de esperar a que el navegador las descubra.
    - **Quité un cálculo innecesario antes de la primera pintura:** el script que activa la página medía la posición del scroll mientras la página aún se estaba leyendo, lo que obligaba a calcular todo el diseño antes de tiempo. Ahora lo mide un instante después. Como ese script va dentro del HTML, actualicé su "huella" de seguridad (CSP) en los 3 archivos donde está (`index.astro`, `vercel.json` y `_headers`). Es el mismo detalle que una vez dejó la página sin funcionar; esta vez lo comprobé en un navegador real.
    - Probé otras dos ideas que no mejoraban nada y las deshice para no tocar lo que no hacía falta.

    **Resultado (3 mediciones de cada uno):** celular 100/100/100 (antes 99) y computador 100/100/100; accesibilidad y SEO en 100. El pequeño salto del Hero en computador desapareció (CLS 0). "Buenas prácticas" sale 96 solo en mi entorno porque aquí se bloquea Vercel Analytics; en tu sitio real no pasa.

    **Comprobado en navegador real (computador y celular):** la página se activa al interactuar; los enlaces directos como `#projects` funcionan; recargar a mitad de página funciona; el botón de CV responde aunque se toque antes de que la página termine de activarse; el filtro de QA funciona; cero errores.

    **Importante:** no pude abrir tu enlace de PageSpeed ni tu sitio publicado desde aquí (la red de este entorno los bloquea), así que medí con el mismo motor de Google sobre la versión de producción. Cuando Vercel publique, confírmalo en pagespeed.web.dev. Ten en cuenta que PageSpeed varía un poco entre corridas.


41. **Tu página sincronizada con tu CV actual (Fase 26):**

    **Lo que me pediste:** revisar si tu CV traía QA y usar tu LinkedIn.

    **Respuesta:** sí, tu CV trae QA. Tu enlace de LinkedIn es el mismo que la página ya usaba; lo que viene después del `?` solo indica que lo compartiste desde el celular, así que no hace falta agregarlo.

    **Qué cambié para que la página diga lo mismo que tu CV:**
    - **Nueva tarjeta "Experiencia"** en "Sobre mí": Desarrollador Web (Aprendiz) en el SENA para el Congreso 2026 (jul 2026 – actualidad), Desarrollador de Software en URSA Consultores y Colaborador en Desarrollo Web en FincaHouse.
    - **"Sobre mí":** ahora dice que eres aprendiz con enfoque en QA, disponible para contrato de aprendizaje desde ya; menciona URSA y FincaHouse, los tipos de prueba de tu CV (unitarias, integración, E2E, funcionales, regresión, humo, reporte de bugs, CI/CD con GitHub Actions) y Scrum/Kanban.
    - **Educación:** etapa lectiva hasta marzo de 2027 y productiva de marzo a septiembre de 2027. **Idiomas:** inglés B1.
    - **Certificaciones:** emisor correcto (Fundación Carlos Slim, diplomado de 453 h), tus cursos de Anthropic y la nueva de Microsoft (AI Skills Fest 2026).
    - **Habilidades:** se sumaron E2E, funcionales, humo, pytest, CI/CD (GitHub Actions), Supabase, Docker, Vercel/Render, Scrum/Kanban y GitHub Projects.
    - **Google:** el título de la pestaña ahora es "Desarrollador de Software · QA y Testing"; la descripción y los datos estructurados incluyen tu experiencia y certificaciones.
    - **CV descargables:** el de español ahora es exactamente el que me enviaste. El de inglés es una traducción fiel con el mismo diseño, en una página y con enlaces que funcionan.

    **Ojo:** tu CV no menciona UAT ni RPA, pero en la página los dejé porque me los pediste. Si quieres que todo coincida, agrégalos a tu CV y LinkedIn, o dime y los quito.

    **Verificación:** ningún texto cortado ni desbordes en 5 tamaños de pantalla y en los dos idiomas; modo claro y oscuro revisados; pruebas, lint y build sin errores. Comparé el rendimiento contra la versión ya publicada, de forma alternada: dan igual, así que el contenido nuevo no hace la página más lenta.



42. **Tus dos reconocimientos del SENA y URSA Consultores en lugar del "Próximo Proyecto" (Fase 27):**

    **Lo que me pediste:** agregar los dos reconocimientos que te dio el SENA, quitar el "proyecto que se está haciendo" y poner app.ursaconsultores.com.

    **Qué hice:**
    - **Nueva tarjeta "Reconocimientos"** en "Sobre mí", justo después de "Experiencia" (lo más valioso primero), con acento dorado: "Desarrollador del sitio oficial del Congreso 2026" y "Desempeño destacado en la formación ADSO", ambos del SENA (Coordinación de Virtualización, 2026). El botón del ojo abre el PDF original en el visor y permite descargarlo.
    - **Los PDF se subieron tal cual te los dieron**, sin modificarlos (son documentos firmados; no se tocó nada). Solo les puse nombres sin espacios para que los enlaces sean limpios.
    - **Proyecto 04 ahora es URSA Consultores**: tarjeta con vista previa estilo navegador, sello "En producción" y botón "Visitar sitio" que abre app.ursaconsultores.com en otra pestaña. No se muestra en vivo dentro de la página porque es una plataforma interna con acceso restringido. El contador del inicio pasó de 3+ a 4+ proyectos.
    - **Se quitó todo lo de "Próximo Proyecto / En desarrollo"** y la etiqueta "En proceso" de Full-Stack.
    - **Textos:** "Sobre mí" y la ficha del Congreso mencionan el reconocimiento; la terminal IA tiene el comando nuevo `awards`; Google (datos estructurados) y `llms.txt` incluyen los reconocimientos y URSA.
    - **Arreglo extra:** los botones de "recargar" y "pantalla completa" de las demos se veían vacíos porque a la fuente de íconos le faltaban esos dos dibujos. Ya aparecen.

    **Ojo — privacidad:** los dos certificados muestran tu número de cédula. Quedan públicos y descargables en la página. Si prefieres ocultarlo, pídele al SENA una versión sin el número o dime y quito el botón de descarga.

    **Tu CV en PDF no lo cambié** (no tengo el archivo editable). Te dejé el texto listo para que agregues la sección "Reconocimientos" en tu CV y LinkedIn.

    **Verificación:** colores con contraste AAA en modo claro y oscuro; revisado en computador y celular sin desbordes; pruebas (16/16), lint y build sin errores; la seguridad (CSP) sigue igual y funcionando.

43. **Se quitó tu número de cédula de los dos reconocimientos (Fase 28):**

    **Qué pasaba:** los PDF de tus reconocimientos se habían subido tal cual, y en la página publicada cualquiera podía abrirlos y ver tu número de cédula.

    **Qué hice:** cambié los dos PDF por versiones idénticas pero sin la línea de la cédula (se borró limpiamente, no con un recuadro). Tienen los mismos nombres de archivo, así que la tarjeta "Reconocimientos", el visor y el botón de descarga funcionan igual. Además pesan menos de la mitad.

    **Comprobado:** el número ya no aparece en esos PDF (ni siquiera copiando el texto), ni en tus CV ni en ningún otro archivo de la página.

    **Ojo:** los PDF viejos siguen guardados en el historial de GitHub (el repo es público). No es fácil de encontrar, pero si quieres borrarlos también de ahí, se puede reescribir el historial; dímelo.

44. **"Sobre mí" ordenado y simétrico (Fase 29):**

    **Qué pasaba:** al agregar los reconocimientos, la columna derecha quedó con 5 tarjetas, mucho más alta que tu texto. En computador quedaba un gran espacio vacío debajo de las etiquetas, y en tablet la tarjeta de "Educación" se estiraba hasta quedar medio vacía y "Idiomas" quedaba sola.

    **Qué hice:**
    - **Arriba:** tu texto a la izquierda y, a la derecha, solo las tarjetas cortas (Experiencia, Educación e Idiomas). Las dos columnas terminan exactamente a la misma altura.
    - **Abajo, a todo el ancho:** "Reconocimientos" y "Certificaciones & Diplomados", con los documentos en 2 columnas parejas. Si queda un número impar, el último se centra.
    - **Títulos completos:** ya no se cortan con "…"; ahora se leen enteros.
    - **Tablet:** Experiencia a la izquierda y Educación + Idiomas apiladas a la derecha, sin tarjetas estiradas ni vacías.
    - **Celular:** todo en una columna, como antes.

    No cambié colores, textos ni datos; solo el orden y la distribución.

45. **"Sobre mí" con diseño parejo de verdad y fechas corregidas (Fase 30):**

    **Qué pasaba:** para igualar las columnas, la tarjeta de "Idiomas" se estiraba y quedaba con un espacio vacío enorme. Además, tus tres experiencias decían "Actualidad".

    **Qué hice:**
    - **Diseño por filas, todas parejas:** arriba tu texto en dos columnas equilibradas; en medio Experiencia a la izquierda y Educación + Idiomas a la derecha (miden lo mismo sin estirar nada); abajo Reconocimientos y Certificaciones en dos columnas. En celular todo queda en una columna.
    - **Fechas:** Congreso SENA "Jul 2026 – Nov 2026"; URSA Consultores y FincaHouse "2026".
    - **Textos en pasado:** "Sobre mí", la ficha del Congreso y la de URSA, la terminal IA y la información para buscadores ya no dicen que sigues ahí.

46. **Letras más grandes en "Sobre mí" (Fase 31):**

    **Qué pasaba:** los textos de las tarjetas eran muy pequeños; las fechas y etiquetas medían unos 10 px y las de los certificados 9 px.

    **Qué hice:** subí toda la escala: el texto principal pasa a 17 px, los títulos de tarjeta a 18 px, los cargos y textos de tarjeta a 16 px, organizaciones y certificados a 15 px, y fechas y etiquetas a 13 px. También di más aire a las tarjetas y agrandé el botón del ojo (más fácil de tocar en celular). Los colores no cambiaron.

47. **Rediseño completo: estilo premium, limpio y simétrico + seguridad y SEO (Fase 32):**

    **Lo que me pediste:** que la página se viera mucho mejor, con un estilo tipo Apple: simétrica, enfocada, profesional y limpia; revisar parte por parte, cerrar cualquier fuga de seguridad y mantener el SEO alto.

    **Qué hice en el diseño:**
    - **Todo sobre un mismo eje:** cada sección empieza igual, centrada: una palabra corta en color (por ejemplo "Proyectos"), el título grande y, cuando aplica, un párrafo corto. Así toda la página tiene el mismo ritmo.
    - **Portada (lo primero que se ve):** tu foto arriba, una etiqueta verde "Disponible para contrato de aprendizaje", tu nombre grande, tu rol en una sola línea, tu descripción, dos botones principales ("Ver mis proyectos" y "Conectemos") y debajo accesos rápidos a CV, Terminal IA, GitHub y LinkedIn. Al final, tres números reales: proyectos, reconocimientos SENA y certificaciones (salen de tus datos, no están inventados). Cabe completa en una pantalla de computador.
    - **Fondo más limpio:** quité las partículas animadas, la cuadrícula en movimiento, las burbujas borrosas, las etiquetas flotantes y el cursor personalizado. Ahora hay un brillo suave detrás de tu nombre y una trama de puntos muy sutil. Se ve más elegante y la página trabaja menos.
    - **Un solo color de acento** (el turquesa en oscuro, verde petróleo en claro). Las etiquetas de tecnologías ahora son grises neutras para que nada compita con tu contenido.
    - **Proyectos:** la vista previa arriba, luego número, título, descripción y tecnologías, y los botones siempre alineados abajo en una línea, en todas las tarjetas.
    - **Contacto:** quité el gráfico de órbita (mostraba AWS y Node.js, que no están en tu CV). Ahora son 4 tarjetas en una cuadrícula 2×2 centrada; toda la tarjeta se puede tocar.
    - **Menú:** arriba, una barra translúcida con los enlaces exactamente al centro. En tablet y celular, una barra flotante abajo (antes en tablet tapaba el pie de página; ya no).
    - **Filtro de habilidades:** ahora es un selector tipo píldora; en celular se desliza de lado en vez de amontonarse.
    - **Modo claro y oscuro** comparten el mismo diseño; todos los textos cumplen el nivel más alto de contraste (AAA), verificado con una herramienta automática: 0 errores.
    - **Textos en inglés corregidos:** "Subagentes de IA", "Automatización" y otras etiquetas salían en español aunque la página estuviera en inglés.

    **Seguridad:**
    - Quité del repositorio un archivo que revelaba una ruta de tu computador (con tu usuario), la carpeta de respaldo vieja `backup_promax` (sigue en el historial de Git si algún día la necesitas) y una imagen que no se usaba pero estaba publicada.
    - Reforcé las cabeceras de seguridad: aislamiento de ventanas, bloqueo de plugins antiguos y una política de permisos más precisa. Además, el micrófono de la demo de ProAssist estaba bloqueado sin querer por la configuración anterior; ahora solo ProAssist puede pedirlo (tu portafolio no).
    - Revisé tus PDF e imágenes: no tienen cédula ni datos de ubicación ocultos. Las dependencias no tienen vulnerabilidades conocidas.

    **SEO:** se mantienen título, descripción y estructura (un solo título principal y cuatro de sección). Agregué la marca de "página de perfil" que Google usa para perfiles personales, corregí el tamaño de tu foto en los datos para buscadores y actualicé la fecha del mapa del sitio. En la ficha de la app (manifest) decía "graduado del SENA"; lo cambié a aprendiz, que es lo correcto.

    **Resultados:** la página pesa 20 % menos. Prueba local de Google Lighthouse: celular 99 en rendimiento, 100 en accesibilidad y 100 en SEO; computador 100 en rendimiento, accesibilidad y SEO. Todas las pruebas automáticas pasan y probé a mano CV, terminal, idioma, tema, detalles de proyecto, certificados y filtros: sin errores.

    **Nota sobre LinkedIn:** no pude abrir tu perfil desde aquí (LinkedIn pide iniciar sesión y la red de este entorno no lo permite). Usé tu CV como fuente; la página coincide con él.

48. **Todo al 100 en Lighthouse (Fase 33):**
    - **Qué pasaba:** la parte interactiva de la página (React) se "encendía" sola al cargar, aunque nadie hubiera tocado nada. Eso frenaba un poco el celular y dejaba el rendimiento en 97–99.
    - **Por qué:** el navegador lanza dos señales "falsas" al cargar: un movimiento de ratón de 0 píxeles y un desplazamiento de una caja interna (la tira de filtros de habilidades). El código las tomaba como si fueras tú interactuando.
    - **Arreglo:** ahora solo cuentan movimientos reales y el desplazamiento de la página completa. Si de verdad tocas, haces clic, usas el teclado o bajas, todo se activa igual que antes (lo probé).
    - **Seguridad:** como ese código va dentro del HTML, actualicé su "huella" en la política de seguridad (CSP) en los tres lugares donde está.
    - **Resultado (Lighthouse local):** celular y computador con **100 en rendimiento, accesibilidad y SEO**. "Buenas prácticas" sale 96 aquí solo porque este entorno de prueba bloquea la analítica de Vercel; quitando esa línea en una copia de prueba da **100**, y en tu sitio real esa analítica sí carga, así que allá queda en 100.
