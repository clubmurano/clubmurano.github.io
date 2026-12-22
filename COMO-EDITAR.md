# Cómo cambiar la configuración del sitio de Club Murano

Cada uno de estos ajustes está en **un solo lugar** y se aplica a todas las páginas.
Para editar: entra al archivo en GitHub, toca el lápiz (✏️ "Edit this file"), cambia el valor y toca **Commit changes**. La página se actualiza sola en 1 o 2 minutos.

| Qué quieres cambiar | Archivo | Qué editar |
|---|---|---|
| Contenedores de Google Tag Manager | `assets/gtm.js` | La lista `GTM_IDS` (cambiar, quitar o agregar códigos `GTM-...`) |
| Número del botón de WhatsApp | `assets/whatsapp.js` | `var WHATSAPP=''` → por ejemplo `'56912345678'` (sin + ni espacios) |
| Mensaje inicial de WhatsApp | `assets/whatsapp.js` | `var MENSAJE=...` |
| Correo del formulario de la Escuela de Verano | `escuela-de-verano/index.html` | `const FORM_URL=''` |
| Correo del formulario de Auspicios | `auspicios/index.html` | `const FORM_URL=''` |
| Reels y fotos de la Escuela de Verano | `escuela-de-verano/index.html` | `const REELS=[]` y `const FOTOS=[]` |
| Grupos, entrenadores y horarios por categoría | `categorias/index.html` | El bloque `const C={...}` |

Dueño de los contenedores de Tag Manager: Club Deportivo Murano. Los permisos de cada contenedor se administran en tagmanager.google.com → Administrar → Administración de usuarios.
