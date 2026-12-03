# Sabores 🍲 — App móvil multiplataforma (React Native + Expo)

Actividad 3 · Diseño y Desarrollo de Aplicaciones para Móviles.

## Cómo ejecutarla

Necesitas Node.js instalado. Abre **dos terminales** en esta carpeta:

```bash
npm install          # solo la primera vez
```

**Terminal 1 – API simulada** (json-server, puerto 3000):
```bash
npm run api
```

**Terminal 2 – la app:**
```bash
npm start
```
Luego pulsa `a` para abrir el emulador de Android, `i` para el simulador de iOS (solo Mac),
o escanea el QR con la app **Expo Go** en tu celular (el celular y el PC deben estar en la misma red Wi-Fi).

> La app detecta sola la IP del PC. Si no conecta, edita `config/api.js`.
> En el emulador de Android, `localhost` es `10.0.2.2`.

## Qué cumple la rúbrica

| Criterio | Dónde |
|---|---|
| Landing | `app/index.jsx` |
| 5 vistas | `app/(tabs)/recetas.jsx`, `categorias.jsx`, `favoritos.jsx`, `nosotros.jsx`, `app/receta/[id].jsx` |
| 2 tipos de navegación | **Stack** (`app/_layout.jsx`) + **Tabs** (`app/(tabs)/_layout.jsx`) |
| Nativewind + 2 fuentes | `className` en todas las vistas · `tailwind.config.js` · `assets/fonts` (Poppins e Inter) |
| Retroalimentación háptica | `components/FavoriteButton.jsx` y botón de la landing |
| API simulada | `api/db.json` (json-server) · hooks en `hooks/useApi.js` y `hooks/useRecipes.js` |

Fuentes: Poppins e Inter (Google Fonts, licencia SIL OFL).
