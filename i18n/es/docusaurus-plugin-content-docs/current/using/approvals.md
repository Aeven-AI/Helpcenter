---
title: Lo que Æven pregunta antes de actuar
description: La tarjeta de aprobación, qué hacen Rechazar, Permitir una vez y Permitir en esta sesión, y los modos de permisos que deciden con qué frecuencia pregunta Æven.
---

# Lo que Æven pregunta antes de actuar

Æven puede leer archivos, ejecutar comandos, abrir páginas y actuar en tus aplicaciones conectadas. Antes de cualquier cosa que vaya más allá de lo que has permitido, se detiene y pregunta. Con qué frecuencia ocurre depende del [modo de permisos](#permission-modes) de la conversación.

## La tarjeta de aprobación

Una petición de permiso ocupa el lugar del cuadro de mensaje, con el encabezado **Esperando aprobación**. Su primera línea nombra la acción con palabras sencillas, por ejemplo:

- **Enviar un mensaje por Gmail**, u otra acción en una [aplicación conectada](../connections/connected-apps.md);
- lo que Æven va a hacer en un sitio web por ti, seguido del nombre del sitio: **Publicar esta respuesta en**, **Publicar este comentario en**, **Publicar esta edición en**, **Publicar esta publicación en**, **Volver a publicar esto en**, **Enviar este mensaje en**, **Enviar este correo en**, **Enviar esta invitación en** o **Enviar este formulario en**. [Navegador](./browser.md)
- que un comando **solicita más acceso del que permite el modo actual**;
- **Allow Aeven to set up computer use?**, la primera vez que Æven va a usar las aplicaciones de un Mac. Lo pregunta incluso con **Acceso completo**. [Uso del equipo](./computer-use.md)

Debajo, los detalles muestran qué pasaría exactamente: el comando que se ejecutaría, o el mensaje con su **Para**, **Asunto** y **Mensaje**, y en un sitio web la **Acción** que lo enviaría, como **Pulsar Enter** o **Hacer clic en «Enviar»**. Léelos antes de responder.

## Cómo responder

| Botón | Qué hace |
| --- | --- |
| **Rechazar** | La acción no se hace. Æven lo sabe y sigue con lo que tiene permitido o busca otra forma |
| **Permitir una vez** | La acción se hace, esta vez. Tu modo de permisos no cambia |
| **Permitir en esta sesión** | La acción se hace y las parecidas no vuelven a preguntar en esta conversación. Solo aparece para algunas acciones |

Cuando solo se ofrecen **Rechazar** y **Permitir una vez**, la línea sobre los botones dice **Permitir se aplica solo a esta llamada; tu modo de permisos no cambia.** Cuando se ofrece **Permitir en esta sesión**, esa línea dice exactamente qué cubriría:

| Tipo de acción | Permitido el resto de la conversación |
| --- | --- |
| Una acción en una cuenta conectada | La misma operación en esa cuenta, con otros destinatarios y contenido. Las demás operaciones siguen preguntando |
| Una acción concreta | Esa acción, repetida |
| Un comando que necesita más acceso | Cualquier comando que tome ese acceso más amplio |
| Un comando que se ejecuta como administrador | Cualquier comando ejecutado como administrador |
| Enviar o publicar en un sitio web | Enviar, publicar y mandar formularios en ese sitio. Los demás sitios siguen preguntando |

Ninguna de estas cambia tu modo de permisos, y ninguna pasa a otras conversaciones.

Mientras se muestra la tarjeta no puedes escribir. Si no estás seguro, **Rechazar** y luego pregunta en la conversación para qué era la acción; Æven puede volver a preguntar. Decir no no te hace perder nada.

## Modos de permisos {#permission-modes}

Cada conversación tiene un modo de permisos, que decide qué puede hacer Æven sin preguntar:

| Modo | Qué puede hacer Æven por su cuenta |
| --- | --- |
| **Solo lectura** | Leer y mirar. Cualquier cosa que cambie algo pregunta antes |
| **Pedir aprobación** | Trabajar libremente dentro de la carpeta del espacio de trabajo de la conversación. Ir más allá (fuera de la carpeta, como administrador o enviando en tu nombre) pregunta antes. El valor predeterminado |
| **Acceso completo** | Cualquier cosa: cambiar cualquier archivo y ejecutar cualquier comando, dentro o fuera de tu espacio de trabajo, sin ninguna tarjeta de aprobación |

**Pedir aprobación** sirve para casi todo. **Solo lectura** es útil cuando solo quieres respuestas sobre tus archivos, no cambios. Reserva **Acceso completo** para una tarea en la que confíes por completo.

### Cambiarlo para esta conversación

Abre el botón **Ajustes** (los controles deslizantes, junto a **+** en el cuadro de mensaje). Su última fila muestra el modo actual con un escudo; haz clic y elige otro. También puedes escribir `/permission` y elegir el modo. El cambio se aplica solo a esta conversación.

### Elegir el modo con el que empiezan las conversaciones nuevas

En la aplicación de escritorio, **Ajustes → General → Modo de permisos** (**Elige el modo de permisos predeterminado para las sesiones nuevas**) fija el modo con el que empieza cada conversación nueva. Las conversaciones que ya existen conservan el suyo.

### Activar el acceso completo

Elegir **Acceso completo**, en cualquiera de los dos sitios, pregunta primero **¿Activar Acceso completo?** y explica que elimina el límite y detiene las solicitudes de aprobación. Marca **Entiendo los riesgos y quiero continuar** y luego **Activar Acceso completo**; **Cancelar** deja el modo como estaba.

## Bots

Un bot actúa sin preguntar en las cuentas que se le dieron, y las demás aprobaciones se piden en su ejecución cuando estás para responder. [Qué puede hacer un bot](../automation/bot-permissions.md)

## Relacionado

- [Responder a las preguntas de Æven](./questions.md)
- [Tus datos](../account/your-data.md)
- [Solucionar un problema](../help/troubleshooting.md)
