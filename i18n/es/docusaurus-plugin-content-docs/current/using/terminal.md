---
title: La terminal
description: Abre una línea de comandos en la carpeta de la conversación junto al chat, ten varias en marcha y deja que Æven escriba en una mientras miras.
---

# La terminal

El panel **Terminal** es una línea de comandos abierta en la carpeta de la conversación. Úsala para ejecutar algo tú mientras Æven trabaja, o para ver cómo Æven ejecuta comandos en ella.

En la app de escritorio se ejecuta en tu computadora. En Æven Web se ejecuta en el entorno aislado de tu cuenta en Æven Cloud. [En Æven Web](#on-aeven-web)

## Abrir una

1. Abre la [barra lateral derecha](./right-sidebar.md) y elige **Terminal**, o elige **+** y luego **Terminal** cuando ya hay otras pestañas abiertas.
2. Elige un shell de la lista, como zsh, bash o PowerShell. Un indicador de carga aparece un momento mientras Æven los busca.

El shell empieza en la carpeta de la conversación. Su pestaña toma el nombre del shell.

Cada pestaña **Terminal** es un shell propio, así que abre tantas como necesites: una para un servidor, otra para comandos.

## Cuánto dura

- Cambiar a otra conversación deja el shell en marcha; al volver, está donde lo dejaste.
- Cerrar la pestaña termina el shell y todo lo que se ejecuta en él.
- Cuando el programa que contiene termina, el panel dice **El proceso terminó** con su código de salida, y **Nueva terminal** inicia un shell nuevo en la misma pestaña. Un shell que se terminó mientras su pestaña seguía abierta dice **Terminal cerrada.**, también con **Nueva terminal**.
- En la app de escritorio, salir de Æven termina todas las terminales, y su historial no se conserva.

## En Æven Web {#on-aeven-web}

En Æven Web la terminal es un shell de Linux en el entorno aislado de tu cuenta en Æven Cloud. Se abre en la carpeta de la conversación dentro de la carpeta de tu cuenta, en cualquier conversación.

- Solo llega a la carpeta de tu cuenta, no a los archivos de tu computadora. Para esos, abre la terminal en la app de escritorio.
- Llega a internet igual que los propios comandos de Æven allí.
- Los programas que necesitan pedir una contraseña en la terminal, como iniciar sesión en otro servidor, no funcionan.
- En una pantalla táctil, una fila de **Teclas de la terminal** debajo ofrece **Esc**, **Tab**, **Ctrl** (la siguiente tecla se envía con Ctrl) y las teclas de flecha.

## Æven en la terminal

Æven puede abrir una terminal, escribir en ella, leer lo que hay en su pantalla y cerrarla. Lo ves pasar: su puntero pulsa la pestaña y señala la línea en la que escribe. Un comando largo, como un servidor de desarrollo, puede seguir en marcha en una pestaña mientras la conversación continúa.

Salvo que la conversación tenga **Acceso completo**, Æven pregunta antes de usar una terminal. [Lo que Æven pregunta antes de actuar](./approvals.md)

## Una terminal, dos ventanas

Cuando la misma conversación está abierta en dos ventanas, ambas muestran la terminal, pero solo una puede escribir en ella. La otra dice **Esta vista es de solo lectura.**; elige **Tomar control** para escribir ahí.

## Cuando algo falla

| Mensaje | Qué hacer |
| --- | --- |
| **Conexión cerrada.** | Elige **Reconectar**. El shell siguió en marcha. |
| **Esta terminal ya no existe. Abre una nueva terminal.** | El shell terminó, por ejemplo porque Æven se reinició. Elige **Nueva terminal**. |
| **Se alcanzó el límite de terminales. Cierra las terminales sin usar e inténtalo de nuevo.** | Una conversación solo puede mantener cierto número de terminales, incluidas las ya terminadas. Cierra las pestañas que ya no uses. |
| **La conexión de la terminal terminó. Reconecta para continuar.**, **No se pudo recibir la pantalla de la terminal. Reconecta para recuperarla.**, **El búfer de entrada está lleno. Reconecta e inténtalo de nuevo.** | Elige **Reconectar**. |
| **No disponible**, con **Error de terminal:** y un motivo | El shell no pudo arrancar o dejó de funcionar. Cierra la pestaña y abre una terminal nueva. |
| **El espacio de trabajo de esta conversación aún no tiene carpeta en este equipo.** | El espacio de trabajo vino de otra computadora. Elige su carpeta con **Vincular espacio de trabajo** en la [barra lateral](./sidebar.md), o espera a que lleguen sus archivos. [Los archivos del espacio de trabajo en todas tus computadoras](./workspace-sync.md) |
| **Esta conversación se ejecuta en otro dispositivo.** | Abre la terminal en la computadora donde se ejecuta la conversación, o trae la conversación aquí con **Opciones → Elegir escritorio**. [Tu escritorio desde Æven Web](./desktop-from-web.md) |

## Relacionado

- [La barra lateral derecha](./right-sidebar.md)
- [El panel Archivos](./files-panel.md)
- [Trabajo que sigue en marcha](./background-jobs.md)
