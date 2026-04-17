# DUNE: ARRAGAN DOMINION - Landing Page

## Archivos incluidos
- index.html
- styles.css
- script.js

## Cómo ejecutar localmente

### Opción 1: Python (incluido en Windows/Mac)
```bash
python -m http.server 8000
```
Luego abrí http://localhost:8000 en tu navegador

### Opción 2: Live Server (VS Code)
Instalá la extensión "Live Server" y clickea en "Go Live"

### Opción 3: npx serve
```bash
npx serve .
```

## Cómo desplegar a producción

### Vercel (Recomendado)
```bash
npm i -g vercel
vercel --prod
```

### Netlify (Arrastrar y soltar)
1. Ve a https://netlify.com/drop
2. Arrastrá la carpeta completa
3. Listo!

### GitHub Pages
1. Creá un repositorio nuevo en GitHub
2. Subí estos 3 archivos
3. Settings → Pages → Main branch → Save

## Notas
- Los colores y fuentes se cargan desde Google Fonts
- El cursor personalizado se desactiva automáticamente en mobile
- Todos los efectos visuales son CSS/JS nativo (sin dependencias)