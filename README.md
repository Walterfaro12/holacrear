# holacrear

Flujo de registro de usuarios en varios pasos (multi-step) hecho con HTML, CSS y JavaScript puro, sin dependencias ni build.

## Pasos del registro

1. **Datos personales**: nombre, apellido y correo electrónico.
2. **Credenciales**: nombre de usuario, contraseña y confirmación de contraseña.
3. **Confirmación**: resumen de los datos ingresados y botón "Registrarse".

Cada paso se valida antes de avanzar (campos obligatorios, formato de email, longitud mínima de la contraseña y coincidencia de contraseñas). Un indicador "Paso X de 3" con barra de progreso muestra el avance, y los botones "Anterior" y "Siguiente" permiten navegar entre pasos.

Al pulsar "Registrarse" se validan todos los pasos, se muestra el mensaje "Registro completado" y los datos se guardan en `localStorage` bajo la clave `registro` como simulación de persistencia (la contraseña no se guarda).

## Cómo abrirlo

Abre `index.html` directamente en el navegador:

```bash
# macOS
open index.html
# Linux
xdg-open index.html
```

O sirviéndolo con un servidor local:

```bash
python3 -m http.server 8000
# luego visita http://localhost:8000
```

## Archivos

- `index.html`: estructura del formulario y los tres pasos.
- `styles.css`: estilos del formulario, pasos, indicador de progreso y botones.
- `script.js`: navegación entre pasos, validaciones, resumen y guardado en `localStorage`.
