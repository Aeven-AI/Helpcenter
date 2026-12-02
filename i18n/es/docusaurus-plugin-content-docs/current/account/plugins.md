---
title: Ajustes de complementos
description: Las piezas de Æven que puedes ajustar —búsqueda en el contenido, búsqueda web, agentes auxiliares y los límites de los comandos— y cómo funciona guardar y restablecer un ajuste.
---

# Ajustes de complementos

Æven está hecho de piezas, y algunas tienen ajustes que quizá quieras cambiar: si la barra lateral busca dentro de las conversaciones, cuántas búsquedas web puede hacer una petición, si los agentes auxiliares pueden elegir su propio modelo. Están reunidos en **Ajustes → Ajustes de complementos**, una tarjeta por pieza.

La mayoría de la gente nunca necesita esta página. Todo lo que hay en ella funciona tal como viene.

## Cambiar un ajuste

1. Abre **Ajustes → Ajustes de complementos**.
2. Abre una tarjeta (**Mostrar los ajustes**).
3. Cambia lo que quieras. La tarjeta queda marcada **Sin guardar** hasta que decidas.
4. Elige **Guardar** para conservar el cambio o **Descartar** para volver atrás.

Un valor que cambiaste queda marcado **Sobrescrito**; **Restablecer el valor predeterminado**, a su lado, lo devuelve al valor de fábrica al guardar. Un campo numérico vacío también usa el predeterminado; uno con algo que no es un número dice **Introduce un número o déjalo vacío para usar el valor predeterminado.** Si Æven no acepta un valor, la tarjeta dice **El despliegue no aceptó estos valores; se conservaron para que los corrijas.** y conserva lo que escribiste para que puedas corregirlo.

## Las tarjetas

Cada tarjeta tiene una descripción de una línea bajo su nombre, citada abajo.

| Tarjeta | Qué puedes cambiar |
| --- | --- |
| **Shell** — *Limita cada comando que ejecuta el agente.* | Límites de cada comando que ejecuta Æven: **Tiempo límite por comando (ms)**, cuánto puede durar un comando antes de detenerlo, y **Límite de salida por flujo (bytes)**, cuánta salida se guarda en memoria; lo que pase de ahí se guarda en un archivo temporal en vez de perderse |
| **Ciclo del agente** — *Cómo despacha el agente las llamadas a herramientas.* | **Llamadas a herramientas en paralelo**: cuántas acciones puede hacer Æven a la vez cuando no dependen unas de otras |
| **Subagentes** — *Controla qué modelos pueden elegir los agentes para los subagentes.* | **Permitir que los agentes elijan modelos para los subagentes**, abajo |
| **Anidamiento de subagentes** — *Permite que los subagentes creen sus propios subagentes.* | **Permitir que los subagentes creen subagentes**, abajo |
| **Búsqueda en sesiones** — *Busca en el contenido de los mensajes desde la barra lateral de sesiones.* | **Buscar en el contenido de las sesiones**: activado, el campo de búsqueda de la barra lateral también mira dentro de tus conversaciones; desactivado, la tarjeta dice **Solo se comparan los nombres de sesiones y de espacios de trabajo.** [La barra lateral](../using/sidebar.md) |
| **Búsqueda web** — *El proveedor de búsqueda de Æven.* | **Máximo de búsquedas por solicitud**: cuántas veces puede buscar en la web una petición antes de tener que responder. La tarjeta también muestra si hay una clave puesta, **Hay una clave configurada.** o **No hay ninguna clave configurada; la búsqueda no estará disponible hasta que la haya.** Las búsquedas pasan por tu cuenta de Æven, así que deja **Clave de API** y **Dirección del servicio** como están |

## Agentes auxiliares y sus modelos

Æven puede encargar parte de una tarea a un agente auxiliar —un subagente— que trabaja en su propia parte y luego informa. [Agentes auxiliares](../using/helper-agents.md)

De forma predeterminada, un auxiliar usa el modelo con el que se configuró o el de la conversación que lo inició. Activa **Permitir que los agentes elijan modelos para los subagentes** y Æven podrá elegir un proveedor, un modelo y un esfuerzo para cada auxiliar, pero solo entre los modelos que marques en **Modelos que los agentes pueden elegir**. Elige al menos uno y luego **Guardar**. El ajuste se aplica a las conversaciones que empiecen después de guardar. Si lo vuelves a desactivar, los modelos marcados se conservan para la próxima vez.

Un modelo marcado que ya no está disponible —se quitó su proveedor o se cerró la sesión de su suscripción— aparece en **Guardados pero no disponibles en este momento**, para que puedas desmarcarlo.

| Lo que dice la tarjeta | Qué hacer |
| --- | --- |
| **No se pudieron cargar los modelos.** | Elige **Reintentar** a su lado |
| **Algunos proveedores de modelos no se pudieron cargar; las opciones guardadas se pueden seguir quitando.** | Faltan por ahora los modelos de algunos proveedores; tus modelos marcados se quedan y aún puedes desmarcarlos |
| **Ningún proveedor de modelos anuncia un modelo en este momento.** | Ningún proveedor ofrece modelos ahora mismo; [añade un proveedor](../using/model-providers.md) o [inicia sesión en una suscripción](../using/model-subscriptions.md) |
| **Selecciona al menos un modelo antes de guardar.** | Marca un modelo o desactiva el interruptor |
| **Los ajustes cambiaron en otro lugar. Descarta tus cambios y vuelve a intentarlo.** | La tarjeta se guardó mientras tanto desde otra ventana u otro dispositivo; elige **Descartar** y vuelve a hacer el cambio |

**Permitir que los subagentes creen subagentes** deja que un auxiliar encargue parte de su propio trabajo a otro auxiliar. Desactivado, que es lo predeterminado, un auxiliar termina su tarea él mismo y solo la conversación principal inicia auxiliares.

## Relacionado

- [Elegir un modelo](../using/models.md)
- [La barra lateral](../using/sidebar.md)
- [Trabajo que sigue en marcha](../using/background-jobs.md)
