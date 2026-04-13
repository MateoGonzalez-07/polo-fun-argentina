# Polo Fun Argentina — Sitio Web

Sitio web oficial de [Polo Fun Argentina](https://polofunargentina.com).  
Desarrollado en HTML5 + CSS3 + JavaScript vanilla. Sin dependencias externas (solo Google Fonts).

---

## Estructura de archivos

```
polofun/
├── index.html              ← Landing principal
├── metodo.html             ← Página: El Método Polo Fun
├── css/
│   └── styles.css          ← Todos los estilos
├── js/
│   └── main.js             ← JS: traducciones, animaciones, navbar, FAQ
├── images/
│   └── README_IMAGENES.md  ← Guía de qué imagen va en cada lugar
├── sitemap.xml
├── robots.txt
└── README.md               ← Este archivo
```

---

## Funcionalidades

- **3 idiomas** — Español 🇦🇷 | Português 🇧🇷 | English 🇺🇸 (sin recarga de página)
- **Navbar sticky** con fondo sólido al hacer scroll
- **Menú hamburguesa** responsive para mobile
- **Animaciones al scroll** con Intersection Observer
- **Contadores animados** en la sección de estadísticas
- **FAQ acordeón** en metodo.html
- **Botón WhatsApp flotante** con efecto de pulso
- **SEO completo**: meta tags, Open Graph, Twitter Cards, Schema.org JSON-LD, sitemap

---

## Cómo actualizar textos

Todos los textos del sitio están en **`js/main.js`** en el objeto `translations`.  
Para cambiar un texto en los 3 idiomas:

1. Abrir `js/main.js`
2. Buscar la key correspondiente (ej: `about_text1`)
3. Modificar el valor en `es`, `pt` y `en`
4. Guardar y hacer push

---

## Cómo reemplazar imágenes

Las imágenes actuales son placeholders de Unsplash.  
Ver `images/README_IMAGENES.md` para la guía completa.

Pasos:
1. Renombrar la foto según la guía (ej: `hero.jpg`)
2. Colocarla en `images/`
3. En el HTML, reemplazar la URL de Unsplash por `images/hero.jpg`
4. Push a GitHub

---

## Deploy en Netlify

### Primera vez (sitio nuevo):
1. Crear repositorio en GitHub: `https://github.com/MateoGonzalez-07/polofun` (Private)
2. Subir el proyecto:
   ```bash
   git init
   git add .
   git commit -m "primera subida - polofun argentina"
   git branch -M main
   git remote add origin https://github.com/MateoGonzalez-07/polofun.git
   git push -u origin main
   ```
3. En [netlify.com](https://netlify.com):
   - Add new site → Import an existing project
   - Seleccionar GitHub → buscar el repositorio
   - Branch: `main`
   - Build command: *(vacío)*
   - Publish directory: *(vacío)*
   - Deploy site
4. Site configuration → Change site name → `polo-fun-argentina` (o similar)

### Actualizaciones:
Cada vez que se modifique algo, ejecutar:
```bash
git add .
git commit -m "descripcion del cambio"
git push
```
Netlify detecta el push y actualiza el sitio en ~30 segundos.

---

## Futura integración de pagos (Stripe)

Los botones de CTA tienen IDs predefinidos para facilitar la integración:

| Servicio               | ID del botón                  |
|------------------------|-------------------------------|
| Equitación y técnica   | `btn-reserva-equitacion`      |
| Experiencias/día campo | `btn-reserva-experiencia`     |
| Transformación         | `btn-reserva-transformacion`  |

---

## Contacto

- **WhatsApp:** +54 9 11 2237-8952
- **Instagram:** [@polo_fun](https://www.instagram.com/polo_fun/) / [@avellanedapablook](https://www.instagram.com/avellanedapablook/)
- **Web actual:** polofunargentina.com
- **Ubicación:** Capilla del Señor, Buenos Aires, Argentina

---

*Sitio desarrollado con Claude Code — Anthropic*
