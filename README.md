# InnovaCore Web

Sitio web corporativo de InnovaCore - Tecnología segura para PyMEs.

## Tecnologías

- **Next.js 15.5.3** - Framework React con SSR
- **React 19.1.0** - Biblioteca UI
- **TypeScript 5** - Tipado estático
- **Tailwind CSS** - Framework de estilos
- **Shadcn UI** - Componentes UI
- **Framer Motion** - Animaciones

## Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build de producción
npm run build

# Producción
npm start
```

El sitio estará disponible en `http://localhost:3000`

## Estructura

```
src/
├── app/              # Páginas Next.js (App Router)
│   ├── page.tsx      # Página principal
│   ├── layout.tsx    # Layout global
│   ├── servicios/    # Servicios
│   ├── nosotros/     # Sobre nosotros
│   ├── casos/        # Casos de éxito
│   ├── precios/      # Precios
│   └── contacto/     # Contacto
├── components/       # Componentes reutilizables
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── ui/          # Componentes UI base
└── lib/             # Utilidades
```

## Configuración

- Next.js permite acceso desde red local (`--hostname 0.0.0.0`)
- SEO optimizado con metadata
- Fuentes: Inter (sans) + Sora (títulos)
