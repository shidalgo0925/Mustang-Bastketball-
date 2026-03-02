# Mustang Basketball Academy

Sitio web profesional para Mustang Basketball Academy.

## Estructura

```
MustangBaskAca/
├── index.html          # Entrada HTML
├── package.json
├── vite.config.js
├── src/
│   ├── main.js         # Entry point (importa CSS y módulos JS)
│   ├── css/
│   │   ├── main.css    # Orquestador de estilos
│   │   ├── _variables.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── header.css
│   │   ├── sections.css
│   │   └── responsive.css
│   └── js/
│       ├── nav.js
│       ├── lightbox.js
│       └── form.js
├── public/
│   ├── images/
│   └── videos/
└── dist/               # Output del build (para producción)
```

## Comandos

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run preview  # Previsualizar build
```

## Deploy

1. Ejecutar `npm run build`
2. Nginx debe apuntar a `dist/`:
   ```
   root /home/ubuntu/MustangBaskAca/dist;
   ```

## Convenciones

- **CSS**: Variables en `_variables.css`, módulos por responsabilidad
- **JS**: Módulos ES6, un archivo por funcionalidad (nav, lightbox, form)
- **Assets**: Imágenes y videos en `public/` (se copian a `dist/`)
