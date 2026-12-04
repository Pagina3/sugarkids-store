# SugarKids – Dulce Infancia | Tienda Online E-Commerce

Tienda online profesional, responsive y personalizable para **SugarKids – Dulce Infancia** (emprendimiento chileno de productos infantiles hechos a mano), diseñada y desarrollada por **NEXO Studio**.

## Características principales

- **Identidad visual SugarKids**: Paleta oficial (`#F4B6D2`, `#59C5C6`, `#C5A0D8`, `#E94B91`, `#FFF9F4`), tipografía redondeada (`Fredoka` + `Nunito`), botones redondeados, sombras suaves y detalles decorativos.
- **Página de inicio completa**: Barra superior editable, encabezado con buscador/favoritos/carrito dinámico, carrusel de banners administrables (campaña navideña inicial reemplazable sin tocar código), 4 categorías con páginas propias, destacados, novedades, personalizados, beneficios, paso a paso, opiniones reales (ocultas mientras no existan), galería, Instagram `@sugarkids_` y preguntas frecuentes.
- **Catálogo dinámico y personalización**: Filtros por categoría, rango de precio y disponibilidad; galería ampliable; precio en CLP o "Consultar precio"; selección de colores, estampados de telas, variantes, nombre del niño/bebé, accesorios e indicaciones.
- **Carrito persistente y pedidos por WhatsApp**: Guardado en `localStorage`, selector de todas las regiones y comunas de Chile, generación automática de mensaje ordenado para WhatsApp y arquitectura extensible para Webpay Plus y Mercado Pago.
- **Panel de administración (`/admin`)**: Gestión de productos, precios, ofertas, stock, categorías, colores/telas, banners, pedidos, opiniones, textos de la tienda y redes sociales.
- **Diseño adaptable**: Barra de navegación inferior en móviles y botón flotante de WhatsApp sin interferir con la navegación.
- **SEO y seguridad**: Metadatos por producto, Open Graph, `sitemap.xml`, `robots.txt`, consentimiento de cookies para Google Analytics 4 y Meta Pixel, y páginas legales/cuidados con advertencias de uso seguro para Babynest y columpios.

## Tecnologías

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** + **Framer Motion** + **Lucide Icons**
- **Supabase** (PostgreSQL, Auth y Storage) con modo demostración local automático si aún no se configuran credenciales.

## Instalación y ejecución local

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Crea tu archivo de variables de entorno copiando `.env.example`:
   ```bash
   copy .env.example .env.local
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abre `http://localhost:3000` en tu navegador.
   - Panel de administración: `http://localhost:3000/admin`
   - Credenciales demo por defecto: `admin@sugarkids.cl` / `sugarkids-admin-2026` (cámbialas en `.env.local` antes de pasar a producción).

## Conexión con Supabase (Producción)

1. Crea un proyecto en [Supabase](https://supabase.com).
2. En el **SQL Editor**, ejecuta el contenido completo de `supabase/schema.sql`. Esto creará las tablas (`categories`, `products`, `fabrics_and_colors`, `banners`, `reviews`, `orders`, `site_settings`), políticas RLS y el bucket `sugarkids-media`.
3. Completa en `.env.local` (o en las variables de entorno de Vercel):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_SESSION_SECRET`

## Despliegue en Vercel

1. Sube el proyecto a GitHub/GitLab.
2. Importa el repositorio en [Vercel](https://vercel.com).
3. Configura las variables de entorno de `.env.example` en el panel de Vercel (`NEXT_PUBLIC_SITE_URL` con tu dominio final).
4. Despliega con el comando por defecto `npm run build`.

---

**Diseñado y desarrollado por NEXO Studio** (`@nexo.studio.cl`)
