# Colegio Santa María Laura · Sitio institucional

Sitio web del colegio **Santa María Laura** (Abancay, Perú): presenta la institución, sus niveles educativos, su propuesta formativa y el proceso de admisión, y publica noticias en un blog.

## Secciones

- **Inicio** con video hero, afiliaciones y accesos a cada nivel.
- **Nuestra institución:** historia, metas, elementos institucionales e infraestructura.
- **Niveles:** inicial, primaria y secundaria.
- **Propuesta educativa:** educación formativa y diferenciada, formación en valores, formación de familia y departamento psicopedagógico.
- **Servicios:** biblioteca y comedor.
- **Admisión.**
- **Blog** con listado y detalle por noticia (`/blog/:id`).

## SEO

`SeoService` actualiza título y descripción de cada ruta, con metadatos Open Graph en `index.html` y SSR para que los buscadores lean el contenido completo.

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Angular 22 + Angular SSR |
| Estilos | CSS propio, responsive |
| Pruebas | Vitest |
| Despliegue | Hosting Apache (`public/.htaccess`) |

## Desarrollo local

```bash
npm install
npm start          # http://localhost:4300 (siempre el mismo)
npm run build
```

---

Desarrollado por [Juan Diego Huamán](https://www.linkedin.com/in/juandiegohuaman/) · [NeoWeb](https://neoweb.website)
