---
title: Sincronización
description: "Ajustes → Sincronización: si este dispositivo se sincroniza, cuánto lleva, tus dispositivos y las carpetas cuyos archivos te siguen a tus otras computadoras."
---

# Sincronización

Inicia sesión en un segundo dispositivo y tus conversaciones, tu memoria y tu personalización ya están ahí. Los ajustes se quedan en cada dispositivo: el idioma, la apariencia, el modelo predeterminado y similares se eligen en cada uno. **Ajustes → Cuenta → Sincronización** es donde ves cómo ocurre y decides en qué participa este dispositivo. [Cómo trabajan juntos tus dispositivos](../using/devices-together.md) explica qué te sigue y dónde se ejecuta una conversación.

## Sincronizar este dispositivo

**Sincronizar este dispositivo** está activado al iniciar sesión. La barra de debajo dice cómo van las cosas:

| Estado | Qué significa |
| --- | --- |
| **Al día** | Todo lo de este dispositivo está en tu cuenta, y al revés |
| **Sincronizando…** | Se están enviando cambios; el contador muestra cuántos han salido |
| **Descargando cambios…** | Están llegando cambios de tus otros dispositivos |
| **Conectando con tu cuenta…** | La sincronización está empezando en este dispositivo, al iniciar sesión o al activarla |
| **Conectando…** | Este dispositivo está llegando a tu cuenta |
| **Sin conexión. Los cambios se guardan y se sincronizan cuando vuelvas a estar en línea.** | No se pierde nada; se pone al día cuando vuelve la conexión |
| **Sincronización en pausa** | Una transferencia no terminó. La señal de aviso de al lado explica por qué y ofrece **Reintentar** |

La primera sincronización de un historial largo tarda un rato; el contador muestra las conversaciones que faltan.

Desactiva **Sincronizar este dispositivo** para que una computadora quede aparte. No se borra nada: lo que ya tiene se queda en ella, y deja de enviar y recibir cambios hasta que lo vuelvas a activar.

### Cuando la sincronización se pausa {#cuando-la-sincronización-se-pausa}

| Mensaje | Qué hacer |
| --- | --- |
| **Los cambios se guardan aquí. La subida no pudo terminar.** | Elige **Reintentar** junto a la señal de aviso. No se pierde nada |
| **La descarga no pudo terminar. Tus datos locales se conservan.** | Elige **Reintentar**. Lo que hay en este dispositivo se queda como está |
| **Vuelve a iniciar sesión para mantener este dispositivo sincronizado. Tus datos locales se conservan.** | Cierra la sesión desde el menú del avatar y vuelve a iniciarla |
| **No funcionó. Inténtalo de nuevo.** | No se pudo activar o desactivar **Sincronizar este dispositivo**. Usa el interruptor otra vez |

## Dispositivos

**Dispositivos** enumera todos los dispositivos de tu cuenta, con el nombre que se dio cada uno (**Dispositivo sin nombre** si no se dio ninguno). El que lleva una marca es **este dispositivo**.

Si la lista no se puede poner al día, una señal de aviso junto a **Dispositivos** dice **No se pudo actualizar la lista de dispositivos.** y ofrece **Reintentar**.

## Archivos {#files}

Debajo de los dispositivos, **Archivos** trata de las carpetas en las que trabajas: la carpeta de un espacio de trabajo te sigue a tus otros ordenadores, para que una conversación pueda continuar allí con los mismos archivos. **Sincronizar archivos** lo pausa en este ordenador, cada espacio de trabajo muestra cuánto ha sincronizado y **Archivos que nunca se sincronizan** enumera lo que se queda. [Los archivos del espacio de trabajo en todos tus ordenadores](../using/workspace-sync.md) lo explica todo, también qué significa cada estado y cómo resolver un archivo con dos versiones.

## Administrar almacenamiento {#manage-storage}

En Æven Web, **Administrar almacenamiento** (*Libera espacio en Æven Cloud.*) está justo debajo de **Sincronizar archivos**. Æven Cloud guarda la carpeta de tu cuenta y una copia de cada uno de tus espacios de trabajo, hasta el [almacenamiento de tu plan](plans-and-credits.md#storage). Elige **Administrar** para ver lo que guarda y ya no necesitas, en tres grupos:

| Grupo | Qué contiene |
| --- | --- |
| **Versiones antiguas de archivos** | Versiones anteriores de archivos que Æven conservó |
| **Paquetes y cachés** | Paquetes instalados y cachés, que se pueden volver a generar |
| **Copias de proyectos sin usar** | Copias de proyectos que ya no usa ningún espacio de trabajo, con el nombre de su espacio de trabajo |

Cada grupo muestra su tamaño, y cada carpeta que contiene se puede marcar o desmarcar; todo empieza marcado. **Mover … a la papelera** aparta lo que está marcado. **No hay nada que limpiar.** significa que no hay nada que liberar.

La fila **Papelera**, debajo de los grupos, muestra cuántos elementos contiene y su tamaño. Ábrela para **Restaurar** una carpeta, o **Eliminar** para borrarla al momento; **Vaciar papelera** las elimina todas de inmediato. Cada carpeta muestra la fecha en que se eliminará sola: 30 días después de entrar. Lo que hay en esta papelera no cuenta para tu almacenamiento.

Esta papelera solo guarda carpetas del almacenamiento de Æven Cloud. Las conversaciones eliminadas tienen la suya. [Eliminar y restaurar conversaciones](../using/trash.md)

## Quién puede leer lo que se sincroniza

Todo se cifra antes de salir de un dispositivo. Para que la clave se quede solo en tus dispositivos, protege tu cuenta con una llave de acceso. [Cifrado de extremo a extremo](encryption.md)

## Relacionado

- [Cómo trabajan juntos tus dispositivos](../using/devices-together.md)
- [Tus datos](your-data.md)
- [Planes y créditos](plans-and-credits.md)
- [Cifrado de extremo a extremo](encryption.md)
