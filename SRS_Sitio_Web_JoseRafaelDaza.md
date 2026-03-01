# Documento de Especificación de Requerimientos (SRS)

## Sitio Web Personal - Daza Romero José Rafael

---

## Información del Documento

| Campo | Descripción |
|-------|-------------|
| **Fecha de Elaboración** | 28 de febrero de 2026 |
| **Cliente** | Daza Romero José Rafael |
| **Descripción del Proyecto** | Desarrollo de Sitio Web de Historia Personal |
| **Versión del Documento** | 1.0 |
| **Estado** | En Desarrollo |
| **Próxima Revisión** | Según avance del proyecto |

---

## 1. Propósito

El presente Documento de Especificación de Requerimientos (SRS) establece los requisitos funcionales, no funcionales y de diseño para el desarrollo de un sitio web personal que presenta la historia académica, profesional y personal de José Rafael Daza Romero. El sitio web debe comunicar de manera efectiva su trayectoria, habilidades técnicas, intereses académicos y aspiraciones profesionales en el campo de la Ingeniería de Sistemas.

---

## 2. Alcance del Proyecto

### 2.1 Incluido en el Alcance

**Desarrollo de una página web responsiva** con las siguientes secciones:

- Sección de presentación principal (hero section) con duotono rojo oscuro
- Sección de origen y formación académica
- Sección de intereses académicos desde temprana edad
- Sección de nivel de idioma (Inglés C2)
- Sección de características personales (voleibol, sociabilidad, responsabilidad, etc.)
- Sección de aptitudes técnicas (Java, Python, caja, mecánica básica)
- Sección protagónica: "El Camino Hacia la Ingeniería de Sistemas"
- Sección de contacto con información personal

**Otros aspectos incluidos:**

- Implementación de diseño minimalista con alto contraste
- Uso de franjas horizontales de ancho completo con colores sólidos
- Integración de imágenes en escala de grises con efectos pop-out
- Responsive design para visualización en dispositivos móviles, tablets y desktops
- Optimización SEO básica
- Hosting e implementación en plataforma web

### 2.2 Excluido del Alcance

- Sistema de gestión de contenidos (CMS) personalizado
- Funcionalidades de comercio electrónico
- Sistema de comentarios o blog interactivo
- Panel de administración avanzado
- Integración con sistemas de terceros complejos (APIs)

---

## 3. Descripción General del Producto

### 3.1 Concepto del Producto

El sitio web es un portafolio digital interactivo que funciona como presentación profesional y académica. Su propósito es comunicar la trayectoria, habilidades y aspiraciones de José Rafael Daza Romero a potenciales empleadores, instituciones educativas y contactos profesionales en el ámbito de la tecnología e ingeniería.

### 3.2 Usuarios Objetivo

- Reclutadores y profesionales de recursos humanos en empresas de tecnología
- Instituciones educativas de educación superior (universidades)
- Contactos profesionales en el sector de Ingeniería de Sistemas
- Potenciales colaboradores en proyectos tecnológicos
- Público general interesado en la trayectoria del autor

### 3.3 Ambiente de Operación

- Navegadores web modernos (Chrome, Firefox, Safari, Edge) - últimas 2 versiones
- Dispositivos: computadoras de escritorio, laptops, tablets y smartphones
- Conexión a internet requerida
- Hosting en servidor web profesional

---

## 4. Requerimientos Funcionales

| ID | Descripción | Prioridad |
|---|---|---|
| RF-001 | El sitio debe mostrar una sección de encabezado (header) con una imagen duotono en rojo oscuro #800500 que contenga el nombre, carrera y frase motivacional | Alta |
| RF-002 | Debe existir una sección de "Origen y Formación" que presente información biográfica con imagen grayscale pop-out | Alta |
| RF-003 | Debe existir sección de "Intereses Académicos" destacando matemáticas, física y habilidades científicas | Alta |
| RF-004 | Debe existir una sección que indique el nivel de Inglés C2 con barra visual de desempeño | Media |
| RF-005 | Debe existir una sección de características personales (voleibol, sociabilidad, independencia, responsabilidad, persistencia) con iconografía lineal | Alta |
| RF-006 | Debe existir una sección de aptitudes técnicas (Java, Python, caja, mecánica) con íconos rojo oscuro | Alta |
| RF-007 | Debe existir una sección protagónica "El Camino Hacia la Ingeniería de Sistemas" con contenido narrativo detallado | Alta |
| RF-008 | Debe existir sección de contacto con número telefónico, Instagram, correo electrónico y frase final motivacional | Alta |
| RF-009 | El sitio debe implementar navegación suave entre secciones (smooth scrolling) | Media |
| RF-010 | El sitio debe mostrar menú de navegación accesible (header o hamburger menu en móvil) | Media |
| RF-011 | Los botones del encabezado ("Conocer mi historia", "Ver habilidades", "Contacto") deben ser funcionales y navegar a sus respectivas secciones | Media |
| RF-012 | Los enlaces de contacto (teléfono, Instagram, correo) deben ser funcionales | Alta |

---

## 5. Requerimientos No Funcionales

### 5.1 Rendimiento

- Tiempo de carga: menor a 3 segundos en conexión de banda ancha
- Optimización de imágenes para reducir peso de archivo
- Minificación de CSS y JavaScript

### 5.2 Usabilidad

- Diseño responsivo: compatible con pantallas de 320px a 2560px de ancho
- Interfaz intuitiva y navegación clara
- Alto contraste para accesibilidad visual (WCAG 2.1 AA)
- Tiempo máximo de aprendizaje: 1 minuto para navegar el sitio

### 5.3 Compatibilidad

- Compatible con navegadores: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Compatible con iOS 12+ y Android 6+
- Validación HTML5 y CSS3

### 5.4 Seguridad

- Certificado SSL/TLS (HTTPS obligatorio)
- Protección contra ataques XSS y CSRF
- Validación de formularios en cliente y servidor
- Privacidad de datos según GDPR (si aplica)

### 5.5 Mantenibilidad

- Código bien documentado y comentado
- Estructura modular y escalable
- Facilidad para actualizar contenido

---

## 6. Requerimientos de Diseño

### 6.1 Identidad Visual

- **Color primario:** Rojo oscuro duotono `#800500`
- **Colores secundarios:** Blanco (`#FFFFFF`), Gris oscuro (`#333333`)
- **Fondos:** Secciones alternadas en franjas de ancho completo (blanco, gris oscuro, rojo oscuro)
- **Tipografía:** Sans-serif moderna para cuerpo (Roboto, Open Sans), script/handwritten para logo

### 6.2 Elementos de Diseño

- Duotono: Efecto de dos colores en imágenes (rojo oscuro y blanco/gris)
- Imágenes en escala de grises (grayscale) con efecto pop-out lateral
- Iconografía lineal minimalista en rojo oscuro
- Barras de desempeño/progreso para habilidades
- Bordes y separadores sutiles

### 6.3 Estructura de Layout

- 8 franjas horizontales principales de ancho completo
- Contenido centrado y alineado verticalmente
- Espaciado consistente entre elementos (padding/margin uniforme)
- Máximo ancho de contenido: 1200px en pantallas grandes

### 6.4 Tipografía

| Elemento | Tamaño | Peso |
|----------|--------|------|
| Títulos (H1) | 48-56px | Bold |
| Subtítulos (H2) | 32-40px | Bold |
| Subencabezados (H3) | 24-28px | Bold |
| Párrafos | 16-18px | Regular |
| Pequeño (small text) | 12-14px | Regular |

---

## 7. Casos de Uso Principales

### 7.1 Caso de Uso 1: Reclutador Visitando el Sitio

- **Actor:** Reclutador de empresa de tecnología
- **Objetivo:** Conocer la experiencia y habilidades de José Rafael
- **Flujo:**
  1. Llega al sitio y ve presentación principal
  2. Navega a sección de habilidades técnicas
  3. Revisa intereses en Ingeniería de Sistemas e IA
  4. Contacta a través de correo o Instagram

### 7.2 Caso de Uso 2: Verificación de Nivel de Idioma

- **Actor:** Reclutador internacional o institución educativa
- **Objetivo:** Confirmar nivel de Inglés para selección
- **Flujo:**
  1. Navega a sección de Nivel de Inglés C2
  2. Visualiza barra de desempeño C2
  3. Lee explicación del nivel alcanzado

### 7.3 Caso de Uso 3: Conocimiento Académico del Usuario

- **Actor:** Potencial colaborador o profesor interesado
- **Objetivo:** Entender formación y motivación académica
- **Flujo:**
  1. Visualiza sección de Origen y Formación
  2. Lee sección de Intereses Académicos
  3. Accede a la sección protagónica sobre el camino a Ingeniería de Sistemas

---

## 8. Tecnologías Recomendadas

| Componente | Tecnología Sugerida |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (vanilla o framework: React/Vue) |
| Preprocesador CSS | SCSS/SASS para estilos modulares |
| Responsive Design | Mobile-first approach, Media queries, Flexbox/Grid |
| Optimización | Webpack/Parcel, Compresión de imágenes (WebP) |
| Hosting | Vercel, Netlify, GitHub Pages, AWS o servicio similar |
| Dominio | Registrar dominio personalizado (.com o .dev) |
| Email | Servicio de correo profesional (Gmail custom domain, Zoho Mail) |
| SEO | Meta tags, Open Graph, Sitemap, robots.txt |
| Analítica | Google Analytics 4 para seguimiento de visitantes |
| Versionamiento | Git + GitHub para control de código |

---

## 9. Cronograma Tentativo

| Fase | Descripción | Duración Estimada |
|---|---|---|
| Fase 1: Diseño | Mockups y prototipos en Figma/Adobe XD | 2-3 semanas |
| Fase 2: Frontend | Desarrollo HTML, CSS, JavaScript | 3-4 semanas |
| Fase 3: Optimización | Responsive design, SEO, optimización de rendimiento | 2 semanas |
| Fase 4: Testing | Pruebas de compatibilidad, usabilidad, rendimiento | 1-2 semanas |
| Fase 5: Deployment | Hosting, dominio, configuración SSL, publicación | 1 semana |
| Fase 6: Mantenimiento | Soporte y actualizaciones continuas | Indefinido |

---

## 10. Criterios de Aceptación

El sitio web debe cumplir con los siguientes criterios para ser considerado completo:

- Todas las 8 franjas principales deben estar presentes y funcionales
- Diseño debe ser 100% responsivo en dispositivos móviles, tablets y desktops
- Todos los enlaces de navegación y contacto deben funcionar correctamente
- Tiempo de carga inferior a 3 segundos en conexión 4G
- Cumplir con estándares WCAG 2.1 AA mínimo para accesibilidad
- Certificado SSL instalado (HTTPS activo)
- Pasar validación W3C de HTML y CSS sin errores críticos
- Verificación en navegadores principales (Chrome, Firefox, Safari, Edge)
- Aprobación visual y funcional por parte del cliente

---

## 11. Restricciones y Supuestos

### 11.1 Restricciones

- Presupuesto disponible para hosting y dominio debe considerarse
- Disponibilidad de imágenes de alta calidad del cliente
- Mantenimiento y actualizaciones serán responsabilidad del cliente o terceros

### 11.2 Supuestos

- Se asume acceso a las imágenes de perfil y académicas del cliente
- Se asume disponibilidad de contacto para validaciones durante desarrollo
- Se asume que el cliente proporciona información actualizada de contacto

---

## 12. Aprobación del Documento

| Rol | Nombre | Firma / Fecha |
|---|---|---|
| Cliente | Daza Romero José Rafael | _____________________ |
| Project Manager | [Por confirmar] | _____________________ |
| Equipo de Desarrollo | [Por confirmar] | _____________________ |

---

## Notas Finales

Este documento constituye la base para el desarrollo del sitio web personal de José Rafael Daza Romero. Cualquier cambio o adición a los requerimientos debe ser documentado en una versión actualizada de este SRS.

**Generado:** 28 de febrero de 2026  
**Versión:** 1.0  
**Documento:** SRS_Sitio_Web_JoseRafaelDaza.md
