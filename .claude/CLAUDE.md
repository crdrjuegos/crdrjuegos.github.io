# Web de Latcent Studio

Sitio estático (HTML, CSS y JS sin librerías) publicado con GitHub Pages.

## Regla principal
**No modificar, renombrar ni borrar `app-ads.txt`** (ningún `.txt`). Lo usa AdMob y debe quedar en la raíz.

Estas notas van en `.claude/` para que GitHub Pages no las publique. No agregar `.nojekyll`, porque las haría visibles en la web. El repositorio es público: no guardar claves ni datos privados.

## URLs del sitio
- Inicio: https://crdrjuegos.github.io/
- Política de privacidad: https://crdrjuegos.github.io/privacidad.html
- Eliminar cuenta: https://crdrjuegos.github.io/eliminar-cuenta.html
- app-ads.txt: https://crdrjuegos.github.io/app-ads.txt

## Apps en Google Play
| App | Paquete | Ficha |
|---|---|---|
| Vórtex: Ruleta de Decisiones | `com.latcentstudio.vortex_app` | https://play.google.com/store/apps/details?id=com.latcentstudio.vortex_app |
| Notaverso | `com.latcent_studio.notaverso` | https://play.google.com/store/apps/details?id=com.latcent_studio.notaverso |
| LancetMusic | `com.latcentstudio.lancetmusic` | https://play.google.com/store/apps/details?id=com.latcentstudio.lancetmusic |

## Otros enlaces
- Política de Notaverso: https://docs.google.com/document/d/e/2PACX-1vT5FWIiNB0pNMiric_yiisoTTPgLv-Ohdavtped7-niBViFbmqtktqoG6d_PXnaku4q8LEIQAJLlwo4/pub
- Eliminar cuenta de Notaverso: https://notaverso-ff0a7.web.app/eliminar-cuenta
- Contacto: crdrjuegos@gmail.com

## Cuentas
Las tres apps permiten crear cuenta o iniciar con Google, y las futuras también.

## Archivos
- `index.html`, `estilo.css`, `animacion.js`: página principal.
- `img/`: logo y copias de respaldo de los iconos. Los iconos se cargan desde Google Play; si fallan, se usa `img/`.

## Al agregar una app o juego
1. Copiar una `<article class="tarjeta">` en `index.html` y un `<img class="satelite">`.
2. Ajustar en `estilo.css` los retrasos de `.satelite` para repartirlos en la órbita.
3. Actualizar `privacidad.html`, `eliminar-cuenta.html` y este archivo.
