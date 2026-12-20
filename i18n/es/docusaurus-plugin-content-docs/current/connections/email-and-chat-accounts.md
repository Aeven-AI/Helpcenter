---
title: Cuentas de correo y de chat
description: "Añade buzones, números de WhatsApp, cuentas de Telegram y servidores de Discord a Æven: cada campo, código y mensaje de sus páginas de conector, y cómo pausar o quitar una cuenta."
---

# Cuentas de correo y de chat

Correo electrónico, WhatsApp, Telegram y Discord no se conectan con un inicio de sesión sin más. Cada uno tiene su propia página en **Ajustes → Conectores**, donde añades cuentas una a una: un buzón, un número de teléfono, una cuenta de Telegram, un servidor de Discord. Activar el interruptor del conector en la lista abre esa página y empieza a añadir la primera.

Puedes añadir varias de cada uno. Cada cuenta es su propia fila con su propio interruptor, así que puedes pausar una y mantener las demás. El interruptor del conector en la lista las pausa o las reanuda todas a la vez sin desvincular ninguna. [Conectores](./connected-apps.md)

## Correo electrónico {#email}

Elige **Agregar cuenta de correo** y rellena el formulario:

| Campo | Qué escribir |
| --- | --- |
| **Dirección de correo** | La dirección del buzón |
| **Contraseña** | Su contraseña: *Usa una contraseña de aplicación si tu proveedor la exige, por ejemplo Gmail, iCloud, Outlook o Yahoo con verificación en dos pasos.* |
| **Correo entrante** | **IMAP (recomendado): carpetas, marcas y borradores** o **POP3: solo la bandeja de entrada** |
| **Enviar correo desde esta cuenta (SMTP)** | Desmárcalo para que la cuenta sea **Solo recibir** |
| **Servidor entrante** y **Servidor saliente (SMTP)** | Cada uno tiene un **Host**, un **Puerto**, una opción de **Seguridad** —**SSL/TLS** o **STARTTLS** (POP3 solo usa SSL/TLS)— y un **Usuario** |
| **El servidor saliente usa otra contraseña** | Márcalo si el envío necesita su propia contraseña y rellena **Contraseña del servidor saliente** |
| **Otras direcciones desde las que envías (separadas por comas)** | Alias desde los que envías con este buzón |
| **Nombre de la conexión** | El nombre que muestra la fila; si lo dejas vacío se usa la dirección |

Æven rellena los servidores de Gmail, Outlook, Hotmail, iCloud, Yahoo, Fastmail, GMX y web.de, y los deduce para otras direcciones; cámbialos si tu proveedor indica otros. La contraseña *se guarda de forma privada para tu cuenta. Nunca se vuelve a mostrar.*

Elige **Conectar**. Æven comprueba antes los dos servidores —**Probando la conexión con tus servidores de correo…**— y solo guarda la cuenta si la comprobación sale bien. Si falla, el formulario dice por qué, empezando por **Servidor entrante** o **Servidor saliente (SMTP)** cuando el fallo es de uno de los dos:

| Lo que ves | Qué hacer |
| --- | --- |
| …el usuario o la contraseña fue rechazado. | Revisa la contraseña; usa una contraseña de aplicación si tu proveedor la exige |
| …no se pudo acceder al servidor. Revisa el host, el puerto y la seguridad. | Corrige el **Host**, el **Puerto** o la **Seguridad** que indica tu proveedor |
| …no se pudo verificar la conexión segura. Revisa el nombre del host y la seguridad. | Comprueba que el nombre del host es exacto y prueba la otra opción de **Seguridad** |
| Revisa la dirección y la configuración del servidor. | Algo del formulario no es válido; revisa cada campo |
| Esta dirección ya está conectada. | El buzón ya está en la lista |
| Alcanzaste la cantidad máxima de cuentas de correo. | Quita un buzón que ya no necesites |
| El servidor no pudo completar la verificación. Inténtalo de nuevo. | Un fallo pasajero; elige **Conectar** otra vez |

La fila de cada buzón muestra su nombre y luego su dirección, su servidor entrante y su servidor saliente, o **Solo recibir**. **Editar conexión** (el lápiz) abre el mismo formulario relleno; los campos de contraseña dicen **Déjalo en blanco para conservar la contraseña guardada**, y **Guardar** vuelve a comprobar los servidores. **Eliminar** (la papelera) quita el buzón.

## WhatsApp {#whatsapp}

Elige **Vincular un número de WhatsApp**. Aparece un código con tres pasos:

1. Abre WhatsApp en tu teléfono.
2. Ve a Ajustes → Dispositivos vinculados → Vincular un dispositivo.
3. Apunta tu teléfono a este código.

La tarjeta dice **Preparando un código…**, después **Esperando que tu teléfono escanee el código…** y **Conectado** cuando el número queda vinculado.

Para vincular sin escanear —por ejemplo, cuando Æven está abierto en el mismo teléfono que vinculas—, elige **Vincular con número de teléfono**. En un teléfono o una tableta la tarjeta empieza así. Escribe **Tu número de WhatsApp**; la casilla **Prefijo del país** que tiene al lado empieza con tu país, y un número escrito con `+` la sustituye. Elige **Obtener código** y aparece un código de ocho caracteres con **Copiar**. Después:

1. Abre WhatsApp en este teléfono o toca la notificación que muestra.
2. Ve a Ajustes → Dispositivos vinculados → Vincular un dispositivo → Vincular con número de teléfono.
3. Escribe este código.

La tarjeta espera —**Esperando que escribas el código en WhatsApp…**— y termina sola. **Escanear un código QR** vuelve al código para escanear; **Cancelar** lo detiene.

| Lo que ves | Qué hacer |
| --- | --- |
| **Revisa el prefijo del país y el número.** | Corrige el número y elige **Obtener código** otra vez |
| **WhatsApp no emitió un código. Inténtalo de nuevo o escanea el código QR.** | Inténtalo de nuevo o escanea el código desde otra pantalla |
| **Tras varios intentos, WhatsApp pausó los códigos nuevos para este número. Inténtalo en una hora o escanea el código QR desde otra pantalla.** | Espera o escanea el código |
| **Ese código no vinculó. WhatsApp emitió uno nuevo: escribe este código.** | Escribe el código nuevo que aparece |
| **El código expiró antes de escanearse.** | Elige **Obtener un código nuevo** |
| **No se pudo acceder a WhatsApp. Revisa tu conexión a internet e inténtalo de nuevo.** | Revisa tu conexión y elige **Obtener un código nuevo** |
| **Este número ya está vinculado.** | Ya está en la lista, y sigue funcionando |
| **Alcanzaste la cantidad máxima de números de WhatsApp.** | Desvincula un número que ya no necesites |

*Aeven se vincula como un dispositivo de tu cuenta de WhatsApp. Los mensajes y la sesión permanecen en esta computadora.* Si WhatsApp no puede funcionar en el dispositivo que usas, la página dice **WhatsApp no está disponible en este dispositivo.**

Para enviar recordatorios a todos tus clientes desde el número de un negocio, deja que lo haga una aplicación. [Mensajes de WhatsApp desde tu aplicación](../apps/whatsapp.md)

Cuando Æven lee mensajes de WhatsApp en una conversación, aparecen como una tarjeta de chat: fotos, stickers y documentos en su sitio, y notas de voz que puedes reproducir.

## Telegram {#telegram}

Elige **Iniciar sesión en una cuenta de Telegram**. Aparece un código con sus pasos:

1. Abre Telegram en tu teléfono.
2. Ve a Ajustes → Dispositivos → Vincular dispositivo de escritorio.
3. Apunta tu teléfono a este código.
4. Si usas verificación en dos pasos, Telegram pedirá luego tu contraseña.

La tarjeta dice **Preparando un código…** y después **Esperando que tu teléfono escanee el código…**. Si Telegram lo pide, escribe tu **Contraseña de verificación en dos pasos** y elige **Enviar contraseña**.

Para iniciar sesión sin escanear, elige **Iniciar sesión con un número de teléfono**:

1. Escribe el número en **Número de teléfono** y elige **Enviar código**.
2. Telegram envía un código a la app o por SMS. Escríbelo en **Código de Telegram** y elige **Verificar código**.
3. Si usas verificación en dos pasos, escribe tu **Contraseña de verificación en dos pasos** y elige **Enviar contraseña**.

Mientras Telegram comprueba, la tarjeta dice **Esperando la confirmación de Telegram…**. **Escanear un código QR en su lugar** vuelve atrás; **Cancelar** lo detiene.

| Lo que ves | Qué hacer |
| --- | --- |
| **Ese código no es correcto. Escribe de nuevo el código que envió Telegram.** | Vuelve a escribir el código |
| **Esa contraseña no es correcta. Inténtalo de nuevo.** | Vuelve a escribir tu contraseña de verificación en dos pasos |
| **Telegram no aceptó este número. Revisa el código de país e inténtalo de nuevo.** | Escribe el número con su prefijo, como +34 |
| **Telegram pidió esperar antes del siguiente intento. Inténtalo más tarde.** | Espera antes de volver a intentarlo |
| **No se pudo acceder a Telegram. Revisa tu conexión a internet e inténtalo de nuevo.** | Revisa tu conexión y elige **Reintentar** |
| **Telegram no pudo completar el inicio de sesión. Inténtalo de nuevo.** / **No se pudo iniciar sesión en la cuenta de Telegram.** | Elige **Reintentar** |
| **El intento de inicio de sesión expiró antes de terminar.** | Elige **Reintentar** y completa los pasos antes |
| **Esta cuenta de Telegram ya tiene la sesión iniciada.** | Ya está en la lista |
| **Alcanzaste la cantidad máxima de cuentas de Telegram.** | Desvincula una cuenta que ya no necesites |

*Aeven inicia sesión con tu propia cuenta de Telegram. La sesión y sus descargas permanecen en esta computadora.* Si Telegram no puede funcionar en el dispositivo que usas, la página dice **Telegram no está disponible en este dispositivo.** La fila de cada cuenta muestra su nombre, su @usuario y su número.

## Discord {#discord}

Elige **Agregar servidor**. La tarjeta dice **Esperando a Discord…**: *Discord se abre en tu navegador. Elige el servidor al que agregarás Aeven y vuelve aquí.* El servidor aparece en la lista en cuanto Discord lo confirma; **Cerrar** oculta la tarjeta.

*Aeven agrega su propia aplicación de Discord al servidor que elijas. El token del bot permanece en los servidores de Aeven y nunca se muestra.* La fila de cada servidor muestra su icono y su nombre, y **Agregado por** con la persona que lo agregó.

Un archivo que Æven envía a Discord puede ocupar hasta 10 MB. Uno más grande se rechaza antes de que Æven te pida aprobar el mensaje.

## Pausar o quitar una cuenta {#pause-or-remove-an-account}

El interruptor de cada fila pausa esa cuenta sin desvincularla. La papelera la quita; WhatsApp, Telegram y Discord preguntan antes, con **Cancelar** junto al botón:

| Servicio | Control | Lo que pregunta | Qué pasa |
| --- | --- | --- | --- |
| Correo electrónico | **Eliminar** | — | Se quita el buzón |
| WhatsApp | **Desvincular WhatsApp** | **¿Quitar Aeven de los dispositivos vinculados de este número y borrar sus mensajes locales?** | Æven sale de los dispositivos vinculados del número y se borran sus mensajes locales |
| Telegram | **Desvincular Telegram** | **¿Cerrar esta sesión de Telegram y borrar sus datos locales?** | La sesión se cierra y se borran sus datos locales |
| Discord | **Eliminar servidor** | **¿Quitar el bot de Aeven de este servidor y borrar su conexión?** | El bot de Æven sale del servidor y se borra la conexión |

## Cuando una cuenta deja de funcionar {#when-an-account-stops-working}

La fila dice qué pasó:

| Lo que ves | Qué hacer |
| --- | --- |
| **El servidor rechazó la contraseña. Elimina la cuenta y agrégala de nuevo.** | La contraseña del buzón cambió: quítalo y añádelo otra vez |
| **Este número se quitó de Dispositivos vinculados en el teléfono. Desvincúlalo aquí y vuelve a vincularlo.** | Elige **Vincular un número de WhatsApp** y vuelve a vincular el mismo número, por ejemplo después de cambiar de teléfono. Recupera su lugar en la lista y conserva su interruptor |
| **Telegram cerró esta sesión. Inicia sesión de nuevo aquí para seguir usando esta cuenta.** | Vuelve a iniciar sesión en esa cuenta |
| **El bot de Aeven ya no está en este servidor. Elimina la conexión aquí y agrega el servidor de nuevo.** | Quita el servidor y vuelve a añadirlo |

## Relacionado

- [Conectores](./connected-apps.md)
- [Qué activa un bot](../automation/what-wakes-a-bot.md)
- [Lo que Æven pregunta antes de actuar](../using/approvals.md)
