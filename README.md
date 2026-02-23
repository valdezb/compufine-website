# COMPUFINE - Website Corporativo

Este proyecto contiene el frontend estático para el sitio web corporativo de **COMPUFINE**, una empresa especializada en automatización empresarial, chatbots de IA y WhatsApp Business.

## Tecnologías Utilizadas
- HTML5 Semántico
- CSS3 (Variables, Grid, Flexbox, UI de Glassmorphism)
- Vanilla JavaScript (Sistema de Partículas de Constelaciones, Sticky Header, Intersection Observer)
- Animaciones puras en CSS y JS (sin dependencias pesadas)

## Estructura de Directorios
```text
compufine-website/
├── index.html                  # Landing Page principal
├── privacy-policy.html         # Política de Privacidad
├── data-deletion.html          # Formulario y política de eliminación de datos
├── terms-of-service.html       # Términos de Servicio
├── css/
│   └── styles.css              # Estilos globales y utilidades
├── js/
│   └── main.js                 # Lógica del Canvas y animaciones
└── assets/
    └── images/                 # Directorio para logos e imágenes
        ├── logo.png
        └── logo-small.png
```

## Características Técnicas Implementadas
1. **Diseño Visual**: Tema oscuro ('Dark Theme') utilizando Glassmorphism.
2. **Interactividad**: Un `canvas` de fondo en el Hero que genera constelaciones interactivas usando puro JS.
3. **Responsive**: Altamente adaptable para cualquier dimensión de pantalla, desde móviles hasta ultra-wide displays.
4. **Performance**: Código JS minificado conceptualmente (sin librerías), carga asincrónica donde es posible.
5. **SEO y Semántica**: Totalmente equipado con etiquetas meta (Open Graph, Twitter Cards) y etiquetas alt consistentes.

## Cómo Ejecutar (Desarrollo Local)
Dado que es un sitio estático, simplemente necesitas servir los archivos por HTTP para probar módulos JS o Canvas sin problemas de CORS.

### Usando npx y serve:
```bash
npx serve
```

### Usando Live Server en VS Code / Antigravity (IDX):
Enciende la extensión "Live Server" abriendo el archivo `index.html`.

## Personalización de Logos
Para mostrar el logo real de Compufine proporcionado, por favor mueve los archivos del logo provistos en la conversación a la ruta:
`assets/images/logo.png`.
(El código incluye variables `onerror` que mostrarán un placeholder con el nombre "COMPUFINE" y la tipografía base si las imágenes aún no se encuentran).

## Compufine.com © 2026. Todos los derechos reservados.
