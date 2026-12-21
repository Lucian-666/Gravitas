# Gravitas

Aplicación educativa interactiva sobre la ley de gravitación universal y el problema de los tres cuerpos, que combina simulaciones físicas, visualizaciones orbitales y un tutor educativo impulsado por inteligencia artificial.

## Tecnologías
- Next.js (App Router)
- TypeScript
- React
- Tailwind CSS
- SVG nativo y `requestAnimationFrame`
- Google Gemini API (tutor educativo mediante IA)

## Características
- **Módulo 01 (Aprende - `/learn`):** Explicación de la ley de gravitación universal de Newton y simulador interactivo en tiempo real para modificar masas ($m_1$, $m_2$) y distancia ($r$), con visualización dinámica y comparación respecto a la configuración inicial (sistema Tierra-Luna).
- **Módulo 02 (Explora - `/solutions`):** Galería interactiva con previsualizaciones en SVG de seis órbitas periódicas del problema de los tres cuerpos (*Lagrange*, *Figure Eight*, *Butterfly I*, *Goggles*, *Moth I* y *Yin-Yang I*).
- **Simulaciones animadas (`/solutions/[slug]`):** Vista detallada de cada órbita con motor de animación basado en `requestAnimationFrame`, controles de reproducción/pausa, reinicio y selector de velocidad.
- **Tutor educativo con IA (Google Gemini):** Asistente conversacional integrado en la aplicación que permite resolver dudas sobre gravitación universal, mecánica orbital y el problema de los tres cuerpos. Utiliza el modelo Gemini de Google para ofrecer explicaciones y facilitar el aprendizaje de los conceptos físicos.
- **Diseño responsive:** Interfaz adaptativa con estética espacial oscura desarrollada con Tailwind CSS.

## Requisitos
- Node.js
- npm
- API Key de Google Gemini

## Instalación
```bash
npm install
```

## Configuración
Configurar las variables de entorno necesarias para la conexión con Gemini en un archivo `.env.local`:

```env
GEMINI_API_KEY=tu_api_key
```

## Desarrollo
```bash
npm run dev
```

## Producción
```bash
npm run build
npm run start
```

## Decisiones técnicas
- **Arquitectura:** Construido con Next.js (App Router), separando componentes de servidor y cliente (`SolutionDetailClient.tsx`). Se utiliza `generateStaticParams` en `/solutions/[slug]` para pregenerar estáticamente las seis rutas de soluciones orbitales y `Suspense` para la carga de la vista de detalle.
- **Inteligencia artificial:** Integración de Google Gemini como motor del tutor educativo, permitiendo ofrecer respuestas contextualizadas sobre los contenidos de la aplicación y complementar el aprendizaje mediante interacción conversacional.
- **Rendimiento:** Uso de `useMemo` en el simulador de gravedad para recalcular la fuerza únicamente cuando cambian las masas o la distancia, y `useRef` junto con `requestAnimationFrame` para gestionar la animación orbital de forma fluida.
- **Visualización:** Las previsualizaciones de la galería y el simulador de tres cuerpos se renderizan mediante gráficos vectoriales (SVG) dinámicos en lugar de motores 3D, lo que mantiene la aplicación ligera y sin dependencias externas adicionales.
- **Tipado:** Uso de TypeScript para definir de forma estricta los identificadores de las soluciones (`SolutionSlug`), las coordenadas (`Point`) y las propiedades de los componentes.

## Limitaciones
- **Modelo orbital ilustrativo:** Las animaciones actuales de las seis soluciones del problema de los tres cuerpos utilizan **trayectorias paramétricas ilustrativas** (funciones trigonométricas con desfase de $120^\circ$), no una integración numérica real de las ecuaciones diferenciales gravitacionales. El motor físico con integrador y condiciones iniciales reales queda pendiente para futuras versiones.
- **Escala visual del simulador:** En el laboratorio de gravedad (`/learn`), los radios visuales de los cuerpos están acotados mediante `Math.min` para mantener una visualización legible independientemente de la masa seleccionada.
- **Dependencia del tutor de IA:** El funcionamiento del tutor educativo requiere conexión a internet y disponibilidad del servicio de Google Gemini. Las respuestas generadas pueden contener imprecisiones, por lo que deben utilizarse como apoyo al aprendizaje.

## Despliegue
- URL de la aplicación: https://gravitas-nu.vercel.app/
- URL de preview: https://gravitas-a6mz6kzoy-lucian-666.vercel.app/

## Uso de IA
Se han utilizado herramientas de inteligencia artificial como apoyo al desarrollo, documentación y refactorización del proyecto. 
Además, Google Gemini se integra directamente en la aplicación como tutor educativo, proporcionando asistencia conversacional para facilitar la comprensión de los conceptos relacionados con la gravitación y la dinámica orbital.

---

© 2026 Gravitas. Desarrollado por: José Manuel Díaz Dávila.