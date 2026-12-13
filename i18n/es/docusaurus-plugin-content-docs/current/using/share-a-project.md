---
title: Enviar, transferir o compartir un proyecto
description: Da a alguien su propia copia de un espacio de trabajo, entrégale un proyecto con sus apps o invita a personas a trabajar en él contigo.
---

# Enviar, transferir o compartir un proyecto

El menú de un espacio de trabajo tiene tres formas de traer a otra persona. Señala el espacio de trabajo en la [barra lateral](./sidebar.md), elige ⋯ y escoge una:

| Opción | Qué recibe la otra persona | Qué pasa con el tuyo |
| --- | --- | --- |
| **Enviar una copia** | Su propia copia de la carpeta, para cambiarla como quiera | Nada. Se queda como está |
| **Transferir** | El propio proyecto, con sus apps publicadas, sus direcciones y sus datos | Va a la [papelera](./trash.md) cuando lo acepta. Un proyecto compartido sigue contigo, como administrador |
| **Trabajar juntos** | Un lugar en el proyecto: los mismos archivos y chats compartidos contigo | Lo conservas, y trabaja en él contigo |

Estas opciones aparecen en un espacio de trabajo de carpeta cuya carpeta está en esta computadora, mientras tienes la sesión iniciada en una cuenta de Æven. No se ofrecen en **Chats**, en **Runs** ni en un espacio de trabajo que vino de otra computadora y todavía no tiene carpeta aquí.

En todos los casos escribes el **Correo electrónico** de la otra persona. No necesita tener ya una cuenta de Æven: la oferta la espera y aparece en cuanto se registra con esa dirección. Æven le envía un enlace por correo, y a ti una confirmación.

## Enviar una copia {#send-a-copy}

1. Elige **Enviar una copia**.
2. Escribe su **Correo electrónico** y elige **Enviar**.

Recibe la carpeta tal como estaba cuando la enviaste. Los cambios posteriores por tu parte no le llegan.

Lo que la copia deja fuera:

- Tus conversaciones, tu memoria, tus inicios de sesión y tus aplicaciones conectadas. Nada de esto viaja nunca.
- El historial de Git del proyecto y las carpetas que se pueden volver a generar, como los paquetes instalados y las cachés. Recibe una carpeta normal.

Los archivos `.env` viajan tal cual, salvo las líneas que conectan con la base de datos de una app de Æven. **Si un archivo `.env` contiene claves o contraseñas tuyas, quítalas antes de enviar la copia.**

Cuando el proyecto es una [aplicación web](./web-apps.md) con una base de datos de Æven, la copia lleva las tablas de la base de datos sin ninguna de sus filas. Cuando la otra persona la abre, su Æven vuelve a configurar la app: una base de datos nueva y vacía, una dirección nueva y una pregunta por cada clave secreta que necesite la app.

Un proyecto de más de 2 GB no se puede enviar: **Este proyecto es demasiado grande para enviarlo.**

## Transferir {#transfer}

1. Elige **Transferir**.
2. Lee **Transferir proyecto**: cuando la otra persona acepte, el proyecto y sus apps, con sus direcciones y sus datos, pasan a ser suyos, y tu proyecto va a la papelera.
3. Escribe su **Correo electrónico** y elige **Transferir**.

Cuando acepta:

- Recibe la carpeta, y cada app publicada conserva su dirección, sus filas, sus archivos subidos y los inicios de sesión de sus visitantes. Las claves secretas de la app se borran, así que introduce las suyas. Los costes de la nube y de la base de datos pasan a ser suyos a partir de entonces.
- Tu espacio de trabajo, con sus conversaciones, va a tu [papelera](./trash.md). Durante 14 días puedes restaurarlo, pero ya no ejecuta las apps. Tus conversaciones no pasan a la otra persona.

### Transferir un proyecto compartido a un miembro {#transfer-to-a-member}

Un proyecto compartido puede pasar a alguien que ya trabaja en él, como un cliente con quien creaste una app. Solo el propietario ve ahí **Transferir**, y solo cuando ya se ha unido otra persona.

1. Elige **Transferir**.
2. Lee **Transferir proyecto**: cuando ese miembro acepte, el proyecto y sus apps, con sus direcciones y sus datos, pasan a ser suyos, y sigues en el proyecto como administrador.
3. Elige al miembro y elige **Transferir**.

Cuando acepta, pasa a ser el propietario. Cada app conserva su dirección, sus datos y sus claves secretas, y sus costes de la nube y de la base de datos pasan a ser suyos. El proyecto, sus archivos y sus chats compartidos siguen en tu barra lateral: puedes seguir trabajando en él o salir desde **Trabajar juntos** cuando termines. Si quitas a ese miembro antes de que acepte, la transferencia se cancela.

## Trabajar juntos {#work-together}

1. Elige **Trabajar juntos**.
2. Escribe su **Correo electrónico**, elige un rol y elige **Invitar**.

La primera invitación convierte el espacio de trabajo en un proyecto compartido. A partir de entonces, cada chat nuevo en él pregunta si es un **Chat compartido** o un **Chat privado**. Si el espacio de trabajo ya tiene chats, la ventana los muestra bajo **Compartir también los chats que ya hay en este proyecto**: marca los que quieras compartir, o marca el encabezado para compartirlos todos. Los que dejes sin marcar siguen siendo tuyos. Un chat que aún se está ejecutando sigue siendo tuyo: **Algunos chats se estaban ejecutando y siguen siendo solo tuyos. Comparte cada uno desde su menú cuando termine.**

 La ventana enumera a las personas que hay en él con su rol y, después, las invitaciones que aún esperan, marcadas como **Invitado**. Para retirar una invitación, elige la papelera junto a ella (**Cancelar invitación**).

| Rol | Puede |
| --- | --- |
| **Propietario** | Invitar a administradores y miembros, cambiar roles y quitar a cualquiera. El propietario no puede salir del proyecto |
| **Administrador** | Invitar a administradores y miembros, cambiar roles y quitar a cualquiera salvo al propietario. Puede salir |
| **Miembro** | Trabajar y hablar en el proyecto. Puede salir |

Todos los que están en un proyecto compartido pueden hablar y trabajar: no hay un rol de solo lectura. [Chatear con otras personas](./shared-chats.md)

Para quitar a alguien, elige la papelera junto a su nombre (**Quitar**): pierde el acceso, y los mensajes que envió se quedan. En tu propia fila, la papelera dice **Salir**.

## Aceptar o rechazar {#accept-or-decline}

Las ofertas y las invitaciones llegan a **Notificaciones**, en el menú bajo tu foto, con **Aceptar** y **Rechazar**. [Notificaciones](../account/notifications.md)

Cuando aceptas, el proyecto llega a tu carpeta de Æven, a **Projects**, con su propio nombre, y aparece como un espacio de trabajo nuevo en tu barra lateral. Desde ahí llega a tus otras computadoras como cualquier espacio de trabajo. [Los archivos del espacio de trabajo en todas tus computadoras](./workspace-sync.md)

Quien lo envió ve si aceptaste o rechazaste. Una oferta no caduca: espera hasta que respondas.

## Cuando no funciona {#when-it-does-not-work}

El motivo se abre en una ventana:

| Mensaje | Qué hacer |
| --- | --- |
| **Escribe un correo electrónico válido.** | Revisa la dirección |
| **Este proyecto es demasiado grande para enviarlo.** | La carpeta pasa de 2 GB. Saca de ella los archivos grandes y vuelve a enviarla |
| **Hay demasiadas copias pendientes de aceptar. Inténtalo más tarde.** | Tienes demasiadas ofertas que nadie ha respondido todavía |
| **Activa la sincronización en Ajustes en este dispositivo y vuelve a intentarlo.** | Esta computadora no puede llegar a la clave de cifrado de tu cuenta. Activa la [Sincronización](../account/sync.md) y vuelve a intentarlo |
| **Esa persona ya trabaja en este proyecto.** | Esa persona ya es miembro |
| **Tu rol no permite este cambio.** | Solo el propietario y los administradores invitan y cambian roles, y nadie cambia al propietario. El propietario no puede salir |
| **Hay demasiadas invitaciones pendientes o el proyecto está lleno. Inténtalo más tarde.** | El proyecto ha llegado a su límite de miembros o de invitaciones abiertas |

Al aceptar, puede que veas **Podrás aceptar esta copia cuando … vuelva a abrir Æven.**: el Æven de quien lo envió tiene que abrirse una vez más para desbloquearlo para ti. **Ya tienes tantas bases de datos de apps como permite una cuenta.** significa que una transferencia te daría una base de datos de app de más: elimina una y vuelve a aceptar.

## Relacionado

- [Chatear con otras personas](./shared-chats.md)
- [La barra lateral](./sidebar.md)
- [Sitios web y aplicaciones web](./web-apps.md)
