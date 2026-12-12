---
title: Los archivos del espacio de trabajo en todas tus computadoras
description: Cómo llegan los archivos de un espacio de trabajo a tus otras computadoras, qué significa el estado de su menú y cómo resolver un archivo con dos versiones.
---

# Los archivos del espacio de trabajo en todas tus computadoras

Cuando usas la app de escritorio en más de una computadora con la misma cuenta, tus espacios de trabajo te siguen, y sus archivos también. Abre un espacio de trabajo en tu segunda computadora y su carpeta está ahí, lista para que la conversación continúe. Æven Cloud también guarda una copia de cada espacio de trabajo, así que sus archivos están en Æven Web mientras tus computadoras están apagadas, hasta el [almacenamiento de tu plan](../account/plans-and-credits.md#storage).

La carpeta de un [proyecto compartido](./shared-chats.md) llega a las computadoras de sus miembros de la misma forma, salvo un proyecto con Git, que todavía no se comparte así.

## Qué viaja

| Espacio de trabajo | Cómo llegan sus archivos |
| --- | --- |
| Una carpeta normal | Se copia desde tu otra computadora y desde entonces se mantiene igual en ambas |
| Un proyecto con Git | Æven usa una copia del mismo proyecto que ya esté en esta computadora si la encuentra. Si no, descarga el proyecto desde donde está alojado, con el inicio de sesión de Git de esta computadora, o lo copia desde tu otra computadora si eso falla. Los cambios que aún no habías confirmado (commit) llegan también, igual que los archivos `.env` del proyecto, que nunca sustituyen uno que ya exista en esta computadora |

La carpeta queda en el mismo lugar dentro de tu carpeta personal que en la otra computadora cuando ese lugar está libre, y si no, en una carpeta nueva con el nombre del espacio de trabajo. **Ajustes → Sincronización → Archivos** muestra dónde está cada una.

Los archivos viajan mientras ambas computadoras están encendidas y conectadas. Una primera descarga grande espera a que el portátil esté enchufado, y una que llenaría casi todo el disco no empieza.

En un proyecto con Git, cuando una conversación continúa en otra computadora, Æven trae primero el trabajo hecho en la computadora donde se ejecutaba antes, siempre que esa computadora esté conectada.

## El estado en el menú del espacio de trabajo

Mientras pasa algo, la parte inferior del menú **Opciones** del espacio de trabajo en la [barra lateral](./sidebar.md) dice qué:

| Estado | Significado |
| --- | --- |
| **Sincronizando archivos** | Están llegando archivos, con cuánto falta |
| **Instalando Git**, **Instalando dependencias** | Se está preparando un proyecto en esta computadora |
| **En pausa con batería** | Una primera descarga grande espera a que haya corriente |
| **Sincronización en pausa en este equipo** | Desactivaste **Sincronizar archivos** |
| **Esperando conexión** | No se puede llegar a ninguna de tus computadoras que tienen los archivos |
| **1 archivo tiene dos versiones** | Mira más abajo |
| **Sin acceso al repositorio** | El inicio de sesión de Git de esta computadora no puede descargar el proyecto. Inicia sesión en el sitio que lo aloja, o deja que se copie desde tu otra computadora mientras esté encendida |
| **No se puede conectar con el servidor** | Revisa la conexión |
| **No hay suficiente espacio en disco** | Los archivos dejarían muy poco espacio en esta computadora. Libera espacio |
| **No se encuentra la carpeta** | La carpeta del espacio de trabajo se movió o se eliminó. Vuelve a elegirla con **Vincular espacio de trabajo** |
| **N archivos no se pueden guardar en este equipo** | Algunos archivos del espacio de trabajo no se pueden guardar en esta computadora |

## Git

Un proyecto con Git necesita Git en esta computadora. Cuando falta, Æven pregunta **¿Instalar Git?**: **Instalar** ejecuta el instalador de tu sistema, que puede pedirte la contraseña, y **Ahora no** lo deja para más tarde. Puedes instalarlo después con **Instalar Git** en el menú del espacio de trabajo.

## Un archivo con dos versiones

Cuando el mismo archivo cambió en dos computadoras antes de que pudieran intercambiarlo, se conservan las dos versiones, y el menú del espacio de trabajo dice cuántos archivos tienen dos versiones. Elige **Comparar versiones**: para cada archivo, la ventana muestra las diferencias y eliges **Conservar la de este equipo** o **Conservar la otra**. Los archivos que no se pueden comparar como texto dicen **No se puede comparar aquí**. Mientras tanto, nada más espera por ello.

## Ajustes → Sincronización → Archivos

- **Sincronizar archivos** pone en pausa la sincronización de archivos en esta computadora. Tus archivos se quedan donde están.
- Cada espacio de trabajo aparece con su carpeta en esta computadora, o **Todavía no está en este equipo**, una barra con cuánto se ha sincronizado y **Mostrar en Finder** o **Mostrar en el Explorador**.
- **Archivos que nunca se sincronizan** → **Editar**: un patrón por línea, como `*.log`, y luego **Guardar**.
- En Æven Web, **Administrar almacenamiento** libera espacio en Æven Cloud. [Administrar almacenamiento](../account/sync.md#manage-storage)

## Relacionado

- [Cómo trabajan juntos tus dispositivos](./devices-together.md)
- [Trabajar en un proyecto compartido](./shared-chats.md)
- [Elegir una carpeta](./choose-a-folder.md)
- [La barra lateral](./sidebar.md)
