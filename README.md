# EM Web

Sitio web estático de EM_web, preparado para desplegarse en GitHub Pages.

## Uso local

1. Abre una terminal en el directorio raíz del proyecto.
2. Ejecuta:
   ```bash
   python -m http.server 8000
   ```
3. Abre `http://localhost:8000` en tu navegador.

## Despliegue en GitHub Pages

Este repositorio incluye una acción de GitHub Actions para publicar el sitio automáticamente en la rama gh-pages.

1. Configura GitHub Pages en tu repositorio:
   - Source: gh-pages branch
   - Folder: / (root)
2. Al hacer push a main o master, la acción desplegará el contenido del repositorio en la rama gh-pages.

## Nota sobre .nojekyll

El archivo .nojekyll evita que GitHub Pages ignore archivos o carpetas especiales durante la publicación.
