# Landing page de Benjamín Del Sante

Landing page personal creada con Next.js, TypeScript y Tailwind CSS. Está lista
para subir a GitHub y publicar en Vercel.

## Requisitos

- Node.js 20.9 o superior
- Una cuenta de GitHub
- Una cuenta de Vercel

## Ejecutar el sitio localmente

1. Abre una terminal en esta carpeta.
2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor local:

   ```bash
   npm run dev
   ```

4. Visita [http://localhost:3000](http://localhost:3000).

## Subir el proyecto a GitHub

1. Entra a [github.com/new](https://github.com/new).
2. Crea un repositorio llamado `benjamin-del-sante-landing`.
3. No agregues README, `.gitignore` ni licencia desde GitHub: ya están incluidos
   en el proyecto.
4. Abre una terminal dentro de esta carpeta y ejecuta:

   ```bash
   git init
   git add .
   git commit -m "Crear landing page personal"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/benjamin-del-sante-landing.git
   git push -u origin main
   ```

5. Reemplaza `TU-USUARIO` por tu nombre de usuario de GitHub.

## Publicar el sitio en Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión con GitHub.
2. Haz clic en **Add New...** y luego en **Project**.
3. Busca el repositorio `benjamin-del-sante-landing` y haz clic en **Import**.
4. Vercel detectará Next.js automáticamente. No cambies la configuración.
5. Haz clic en **Deploy**.
6. Cuando termine el proceso, Vercel mostrará la URL pública del sitio.

## Editar el contenido

Los textos principales y el correo de contacto se encuentran en:

```text
app/page.tsx
```

El título y la descripción para buscadores se encuentran en:

```text
app/layout.tsx
```
