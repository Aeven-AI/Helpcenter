---
title: Skills
description: "Procedimientos que Æven sigue igual cada vez: qué viene incluido, cómo importar los tuyos y quién puede iniciar una."
---

# Skills

Una skill es un procedimiento escrito: los pasos de una tarea que haces a menudo, con las instrucciones y los archivos que necesita. Se la enseñas a Æven una vez y la próxima vez se ejecuta igual, en lugar de que vuelvas a explicar el formato, el orden y las excepciones.

Una skill es cómo hacer algo. Un [bot](../automation/automations.md) es cuando eso se ejecuta por su cuenta. Una skill que usa una cuenta necesita esa cuenta [conectada](../connections/connected-apps.md).

## Dónde están

**Ajustes → Habilidades** tiene dos pestañas: **Habilidades**, las de tu biblioteca, y **Catálogo**, las que vienen con Æven. Mientras tu biblioteca esté vacía, la página se abre en **Catálogo**. Escribe `/` en el cuadro de mensaje para ver qué puedes iniciar por su nombre. [Iniciar una desde el cuadro de mensaje](#start-from-message-box)

Las skills integradas vienen con Æven y están siempre disponibles. A propósito no aparecen en tu lista, porque no hay nada que desactivar.

En la pestaña **Habilidades**:

| Control | Qué hace |
| --- | --- |
| **Buscar habilidades** | Acota tu biblioteca por nombre y descripción |
| **Importar habilidad** | Trae una skill desde un enlace, un archivo u otro agente. [Importar las tuyas](#importar-las-tuyas) |
| El interruptor de una skill | La activa o la desactiva sin quitarla |
| El nombre de una skill | Abre su página. [La página de una skill](#looking-inside-one) |

La pestaña **Catálogo** tiene su propia búsqueda y sus opciones de visualización. [El catálogo de skills](../tips/skill-catalog.md#browse-the-catalog)

## Skills que vienen con un conector

La mayoría de los conectores traen sus propias skills: la de Gmail sabe enviar correo y ordenarlo con etiquetas, la de Drive sabe de Docs, Sheets, Slides y comentarios, la de GitHub sabe de repositorios, issues y pull requests, y los conectores de chat conocen sus propias herramientas. Aparecen dentro de los detalles del conector, se activan con el conector y no se pueden habilitar por separado: si desconectas el conector, desaparecen. [La página de un conector](../connections/connected-apps.md#la-página-de-un-conector)

El catálogo también incluye skills escritas para trabajo general. Búscalas, mira con qué frecuencia está instalada una y activa las que quieras; una skill del catálogo que activas se suma a tu biblioteca.

## Importar las tuyas

**Ajustes → Habilidades → Importar habilidad** abre un cuadro. En **Enlace de GitHub o paquete npm**, pega:

- una URL de GitHub, un paquete npm o la forma abreviada `owner/repository`; después elige **Importar**, y Æven descarga el archivo e importa todas las skills que contiene;

o elige **Elegir un archivo** y escoge:

- un `SKILL.md`, un paquete `.skill` o un ZIP con exactamente una skill dentro.

Importa solo skills en las que confíes; el aviso del botón también lo dice. Una skill son instrucciones que Æven seguirá con tus herramientas y tus archivos.

Después de una importación, el cuadro te dice qué ha llegado:

| Lo que dice | Lo que pasó |
| --- | --- |
| Agregadas | Hay una nueva skill en tu biblioteca |
| Se mantiene la integrada | Æven ya responde a ese nombre con una skill propia o una anterior; la importación no la reemplazó |
| Algunos archivos referenciados no estaban en el repositorio | La skill llegó sin archivos que menciona; aun así funciona con lo que vino |

## Skills instaladas por otro agente

Si Claude Code o Codex están instalados en este equipo, el cuadro **Importar habilidad** muestra las skills que encuentra allí bajo **Claude** y **Codex**, cada uno con su recuento. Si activas una, se copia a tu biblioteca; si la desactivas, se quita tu copia y la carpeta del otro agente queda como está. Una skill solo aparece cuando activarla realmente puede instalarla.

Un agente sin nada instalado dice **No se encontraron habilidades de este agente en esta computadora.** Si las carpetas no se pudieron leer, el cuadro dice **No se pudieron leer estas habilidades en esta computadora.**

## Quién puede iniciar una skill

| Iniciada por | Cuándo |
| --- | --- |
| Tú, escribiendo `/name` | Siempre, para todas las skills de tu biblioteca |
| El modelo, cuando reconoce la tarea | Solo mientras **El modelo puede iniciar esta habilidad** esté activado en esa skill: *Desactivado, solo tú puedes ejecutarla con /name.* |

Una importación toma su primer valor del ajuste propio de la skill, así que una skill que pidió no iniciarse automáticamente sigue así. Desactivarlo es la elección correcta para algo costoso o para un procedimiento que quieres dirigir tú.

## Iniciar una desde el cuadro de mensaje {#start-from-message-box}

Escribe `/` y mira en **Habilidades** dentro del menú; sigue escribiendo para acotar la lista. Elige una y se coloca al principio del mensaje, así que `/nombre` seguido de lo que quieres es toda la petición. Una habilidad marcada **solo usuario** es una que el modelo nunca inicia por su cuenta; solo tú puedes, de esta forma. [Comandos y menciones](./commands.md#start-a-skill)

Cuando Æven sigue una skill, la conversación muestra un paso **Habilidad**: **Cargando la habilidad** mientras lee el procedimiento y después el nombre de la skill. Abre el paso para ver las **Instrucciones** que siguió. Si no pudo leer el procedimiento, el paso dice **No se pudo cargar la habilidad**; si detuviste la respuesta antes, **Se detuvo la carga de la habilidad**. [Sigue lo que hace Æven](./follow-the-work.md)

## Ver qué hay dentro {#looking-inside-one}

Elige una skill de tu biblioteca para abrir su página. Esa es la respuesta honesta a «¿qué hará esto en realidad?»: léela antes de activar algo que hayas encontrado en internet.

| En la página | Qué es |
| --- | --- |
| El interruptor junto al nombre | Activa o desactiva la skill |
| **Importación personal** | Marca una skill que trajiste tú |
| **El modelo puede iniciar esta habilidad** | Si Æven puede iniciarla por su cuenta, arriba |
| Las instrucciones | El procedimiento en sí, tal como lo lee Æven |
| **Archivos del paquete** | Los demás archivos que vinieron con ella: scripts, plantillas, referencias |
| **Eliminar habilidad** | Borra tu copia, abajo |

La flecha de arriba, **Todas las habilidades**, te devuelve a la lista. Un enlace a una skill que ya quitaste abre una página que dice **Esta habilidad ya no está en tu biblioteca.**

## Cuando una skill necesita un programa {#when-a-skill-needs-a-program}

Algunas skills dependen de software en tu equipo. Cuando activas una, Æven instala lo que necesita, con un indicador de carga junto al interruptor mientras trabaja. Si la instalación falla, queda una señal de aviso junto al interruptor; al pasar el puntero muestra **No se pudieron instalar las herramientas de esta habilidad**. El resto de Æven sigue mientras tanto.

## Quitar una

**Eliminar habilidad** borra tu copia de una skill importada, y el cambio se aplica desde el siguiente mensaje. Las skills integradas no se pueden quitar, y las skills de un conector se van con el conector.

## Relacionado

- [El catálogo de skills](../tips/skill-catalog.md)
- [Conectores](../connections/connected-apps.md)
- [Lo que Æven pregunta antes de actuar](./approvals.md)
- [Bots](../automation/automations.md)
