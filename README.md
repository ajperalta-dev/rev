# Demo móvil para iPhone

Prototipo visual basado en las imágenes facilitadas. Reproduce automáticamente el logo, un acceso simulado y la cuenta con un aviso de «Cuenta restringida». El botón «Entendido» cierra el aviso; «Ver estado de la cuenta» vuelve a abrirlo y «Repetir» reinicia la secuencia.

El texto del aviso es ilustrativo, no es una comunicación oficial de Revolut. La app no solicita claves, no autentica usuarios y no se conecta a servicios bancarios. Las capturas contienen los datos de la referencia original: revisarlos antes de publicar el proyecto.

## Ejecutar en la computadora

Con Node.js instalado:

```sh
npm start
```

Abrir http://localhost:4173. También se puede abrir index.html directamente para una vista previa sin instalación ni modo sin conexión.

## Usar en iPhone

Para probar en la misma red Wi-Fi, abrir en Safari `http://IP-DE-TU-PC:4173` (la conexión debe estar permitida por el firewall). Para instalarla y habilitar el funcionamiento sin conexión, servir esta carpeta desde un alojamiento HTTPS y abrir su dirección en Safari. Usar Compartir → Añadir a pantalla de inicio y abrirla desde el icono. Se trata de una app web, no de un archivo IPA ni de una publicación en App Store.

## Publicar en Vercel

El repositorio incluye `vercel.json` para servir la app como sitio estático. El comando `npm run build` copia únicamente los archivos del navegador a `dist/`. Vercel publica esa carpeta sin ejecutar `server.cjs`, que se usa solo para las pruebas locales. Al subir cambios a la rama conectada, Vercel inicia un nuevo despliegue.

## Personalizar

- Texto del aviso: index.html.
- Duraciones de la secuencia: app.js (1,8 s, 4,4 s y 5,1 s desde la apertura).
- Aspecto y animaciones: styles.css. Respeta la preferencia de movimiento reducido.
- Imágenes originales: assets/.

Después de modificar archivos para una publicación, cambiar el nombre de CACHE en sw.js para renovar los archivos guardados. El modo sin conexión requiere una primera carga completa por HTTPS o localhost.
