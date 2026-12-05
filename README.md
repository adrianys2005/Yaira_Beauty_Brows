# Yaira Beauty Brows — Página Web de Citas por WhatsApp

Mini página web moderna y responsiva en colores **morado, blanco y dorado** para **Yaira Beauty Brows** (Yaira Padilla), ubicada en **San Luis**, con formulario interactivo que genera el mensaje listo para agendar citas por WhatsApp al `300 505 2909`.

## Archivos del proyecto

- `index.html`: Estructura principal (Hero, Servicios y precios, Beneficios, Formulario de cita por WhatsApp y Ubicación).
- `styles.css`: Diseño visual en morado real, blanco puro y dorado metálico, adaptable a celular y escritorio.
- `app.js`: Validación del formulario, vista previa del mensaje en vivo y enlace directo a `https://wa.me/573005052909`.
- `assets/`: Imágenes de muestra para hero y servicios.
- `render.yaml`: Configuración automática (*Blueprint*) para desplegar como **Static Site** gratuito en Render.

## Cómo subirla a Render (Gratis)

### Opción 1: Subir carpeta a GitHub y conectar como Static Site (Recomendada)
1. Sube el contenido de la carpeta `Yaira_Beauty_Brows` a un repositorio en tu cuenta de **GitHub**.
2. Entra a [Render](https://render.com) e inicia sesión.
3. Haz clic en **New +** → **Static Site**.
4. Conecta tu repositorio de GitHub.
5. Configura los campos así:
   - **Name**: `yaira-beauty-brows`
   - **Branch**: `main` (o la rama principal de tu repo)
   - **Build Command**: *(déjalo vacío)*
   - **Publish Directory**: `.`
6. Haz clic en **Create Static Site**. En menos de 1 minuto tendrás tu enlace `https://yaira-beauty-brows.onrender.com` activo y gratuito.

### Opción 2: Usar Blueprint (`render.yaml`)
1. En Render haz clic en **New +** → **Blueprint**.
2. Selecciona tu repositorio; Render leerá `render.yaml` y configurará todo automáticamente.

## Cómo probarla en tu computador

Abre `index.html` directamente en tu navegador o ejecuta un servidor local dentro de la carpeta:

```bash
python -m http.server 8080
```

Luego visita `http://localhost:8080`.
