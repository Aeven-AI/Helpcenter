---
title: Tus datos
description: Dónde viven tus archivos, tus conversaciones y tus cuentas conectadas, cómo descargarlo todo y cómo eliminarlo o eliminar tu cuenta.
---

# Tus datos

Æven trabaja con tus propios archivos, en tus propias carpetas, en tu propia computadora. Esta página dice qué se guarda y dónde, cómo llevarte una copia y cómo eliminarlo.

## En tu computadora

- **Tus archivos** se quedan donde están. Æven los lee y los escribe en la carpeta que elegiste. Con la [sincronización de archivos](../using/workspace-sync.md), la carpeta de un espacio de trabajo también se copia a tus otras computadoras y a Æven Cloud, y la carpeta de un [proyecto compartido](../using/shared-chats.md) a las computadoras de sus miembros.
- **Las conversaciones** se guardan en la carpeta de datos propia de Æven en tu computadora, así que las conversaciones anteriores están ahí cuando vuelves a abrir la aplicación. Una copia también se sincroniza con tu cuenta, para que aparezcan en tus otros dispositivos.
- **Los ajustes** se quedan en el dispositivo en el que los eliges.
- **El estado de inicio de sesión** se guarda en esa computadora, así que no tienes que iniciar sesión otra vez en cada arranque.

## En tus otros dispositivos {#en-tus-otros-dispositivos}

Inicia sesión con la misma cuenta en una segunda computadora y verás la misma memoria, las mismas conversaciones y la misma personalización. Los ajustes como el idioma, la apariencia y el modelo predeterminado se quedan en cada dispositivo. Cada cambio se cifra en el dispositivo donde ocurre y se envía a tu cuenta; los otros dispositivos lo recogen, normalmente en menos de un segundo mientras ambos están conectados. Las carpetas en las que trabajas también pueden seguirte.

**Ajustes → Cuenta → Sincronización** muestra si este dispositivo está al día, enumera tus dispositivos y te permite detener la sincronización de una computadora sin borrar lo que contiene. [Sincronización](sync.md)

La copia sincronizada se guarda cifrada en los servidores de Æven. Al principio Æven tiene la clave que la abre; Æven no lee tu memoria, y el acceso está limitado a las personas que operan el servicio y queda registrado. Puedes activar el [cifrado de extremo a extremo](./encryption.md), en el que la clave se queda en tus propios dispositivos y Æven no puede abrir lo sincronizado.

## En los servidores de Æven {#en-los-servidores-de-aeven}

Tu cuenta, tu plan y tu saldo de créditos viven con tu cuenta de Æven. La copia de tu memoria, tus conversaciones y tu personalización que viaja entre tus dispositivos también se guarda allí, para que un dispositivo que estuvo desconectado pueda ponerse al día. Æven Cloud también guarda la carpeta de tu cuenta y una copia de tus espacios de trabajo, hasta el almacenamiento de tu plan. [Planes y créditos](plans-and-credits.md#storage) A los servicios conectados se llega mediante tokens que emite el proveedor cuando inicias sesión; esos tokens son lo que hace funcionar una conexión hasta que la quitas.

El contenido de una tarea se envía al modelo que la responde para producir la respuesta. [Elige un modelo](../using/models.md) dice qué modelo responde.

## Descargarlo todo {#descargarlo-todo}

**Ajustes → Cuenta → Tus datos → Exportar datos** (*Descarga todo en un zip.*) lo descarga todo en un único archivo zip; el **?** de al lado, **Qué incluye tu exportación**, enumera el contenido: tus chats, tus recuerdos, los archivos que Æven hizo para ti, las grabaciones y los ajustes, además de lo que los servidores de Æven guardan sobre tu cuenta: perfil, plan, pagos y uso. Nunca se incluyen contraseñas, tokens de acceso ni claves de cifrado.

Elige **Exportar** y escoge dónde guardar el archivo (algunos navegadores lo dejan directamente en tus descargas); la descarga empieza al instante. La fila va contando mientras avanza (*Exportando…* con el porcentaje y el tamaño hasta ahora) y dice **Exportación guardada.** al terminar.

| Mensaje | Qué hacer |
| --- | --- |
| **Ya hay una exportación en curso. Inténtalo en unos minutos.** | Espera a que termine y vuelve a intentarlo |
| **No se pudo completar la exportación. Inténtalo de nuevo.** | Elige **Exportar** otra vez |

## Eliminar cosas

| Para eliminar | Haz esto |
| --- | --- |
| Una conversación | **Opciones → Eliminar sesión** en la conversación. Espera en la papelera durante 14 días; **Eliminar para siempre** o **Vaciar papelera** la borra al momento, con los recuerdos aprendidos en ella — [Eliminar y restaurar conversaciones](../using/trash.md) |
| Un enlace compartido | **Compartir → Gestionar** bajo cualquier respuesta, y la papelera junto al enlace — [Compartir una respuesta](../using/share-a-response.md) |
| Un recuerdo | Elimínalo en **Ajustes → Memoria** |
| Una conexión | Elimínala en **Ajustes → Conectores** o revócala en el proveedor |
| Versiones antiguas de archivos, cachés y copias sin usar en Æven Cloud | **Ajustes → Cuenta → Sincronización → Administrar almacenamiento** en Æven Web — [Administrar almacenamiento](sync.md#manage-storage) |
| Una skill que importaste | **Eliminar habilidad** en **Ajustes → Habilidades** |
| Tu cuenta y todos sus datos | **Eliminar cuenta**: mira más abajo |

Eliminar un bot detiene sus ejecuciones futuras; los archivos que ya produjo se quedan en tu carpeta hasta que los borres. Quitar o borrar las ejecuciones de un bot archiva sus conversaciones y no elimina nada. [Ejecuciones y resultados](../automation/bot-runs.md#clear)

## Eliminar tu cuenta {#eliminar-tu-cuenta}

**Ajustes → Cuenta → Tus datos → Eliminar cuenta** (*Se borra tras 30 días.*) cierra tu cuenta; el **?** de al lado, **Cómo funciona la eliminación**, resume lo que sigue. Antes de hacer nada, **¿Eliminar tu cuenta?** enumera lo que se pierde: chats, recuerdos, archivos y grabaciones en todos tus dispositivos, **Tu copia en Æven Cloud y tus archivos sincronizados**, la renovación de tu plan y el crédito que te quede, con la fecha en que se borra todo. Escribe tu dirección en **Escribe tu correo para confirmar** y, si la verificación en dos pasos está activada, un código en **Código de autenticación o de recuperación**; luego elige **Eliminar cuenta**.

| Mensaje | Qué hacer |
| --- | --- |
| **Ese no es el correo de esta cuenta.** | Escribe el correo con el que inicias sesión |
| **Ese código no funcionó. Inténtalo de nuevo.** | Escribe el código que muestra ahora tu aplicación de autenticación, o un código de recuperación sin usar |
| **Demasiados intentos. Inténtalo más tarde.** | Espera un rato antes de volver a intentarlo |
| **No pudimos eliminar tu cuenta. Inténtalo de nuevo.** | No se ha borrado nada. Vuelve a intentarlo |

Al confirmar:

- Tu cuenta se cierra al instante y se cierra la sesión en todos tus dispositivos.
- Tu plan no se renovará y pierdes el crédito que te quede.
- **Tras 30 días se borra todo**: tu cuenta y tus chats, recuerdos, archivos y grabaciones en todos tus dispositivos y en Æven Cloud, junto con tus archivos sincronizados.

¿Cambiaste de idea? Inicia sesión dentro de esos 30 días. Æven dice **Tu cuenta está programada para eliminarse** con la fecha; **Recuperar cuenta** lo devuelve todo como estaba, incluido el plan que terminó la eliminación, y **Cerrar sesión** la deja programada. Si la recuperación falla, Æven dice *No pude recuperar tu cuenta. Inténtalo de nuevo*.

## Relacionado

- [Sincronización](sync.md)
- [Eliminar y restaurar conversaciones](../using/trash.md)
- [Tu cuenta](your-account.md)
- [Lo que Æven recuerda](../using/memory.md)
- [Conectores](../connections/connected-apps.md)
