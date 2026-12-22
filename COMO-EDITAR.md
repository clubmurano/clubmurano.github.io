# Cómo cambiar la configuración del sitio de Club Murano

## Lo del día a día: la planilla de Google
Resultados, números de la temporada, próximos partidos, horarios y entrenadores por categoría, y datos de la Escuela de Verano se editan en la **planilla de Google del club**. No hace falta tocar código: guardas la planilla y la página se actualiza en unos minutos.
La planilla se conecta en `assets/hoja.js` (`var SHEET_ID = '...'`). Debe estar compartida como "Cualquier persona con el enlace: Lector". No escribas datos privados en ella: lo que contiene es público.

## Configuración (cambia poco)

Cada uno de estos ajustes está en **un solo lugar** y se aplica a todas las páginas.
Para editar: entra al archivo en GitHub, toca el lápiz (✏️ "Edit this file"), cambia el valor y toca **Commit changes**. La página se actualiza sola en 1 o 2 minutos.

| Qué quieres cambiar | Archivo | Qué editar |
|---|---|---|
| Planilla de Google conectada | `assets/hoja.js` | `var SHEET_ID = ''` → el ID de la planilla |
| Contenedores de Google Tag Manager | `assets/gtm.js` | La lista `GTM_IDS` (cambiar, quitar o agregar códigos `GTM-...`) |
| Número del botón de WhatsApp | `assets/whatsapp.js` | `var WHATSAPP=''` → por ejemplo `'56912345678'` (sin + ni espacios) |
| Mensaje inicial de WhatsApp | `assets/whatsapp.js` | `var MENSAJE=...` |
| Correo del formulario de la Escuela de Verano | `escuela-de-verano/index.html` | `const FORM_URL=''` |
| Correo del formulario de Auspicios | `auspicios/index.html` | `const FORM_URL=''` |
| Reels y fotos de la Escuela de Verano | `escuela-de-verano/index.html` | `const REELS=[]` y `const FOTOS=[]` |
| Grupos, entrenadores y horarios por categoría | `categorias/index.html` | El bloque `const C={...}` |

Dueño de los contenedores de Tag Manager: Club Deportivo Murano. Los permisos de cada contenedor se administran en tagmanager.google.com → Administrar → Administración de usuarios.
