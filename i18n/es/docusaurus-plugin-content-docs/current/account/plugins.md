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

Un valor que cambiaste queda marcado **Sobrescrito**; **Restablecer el valor predeterminado**, a su lado, lo devuelve al valor de fábrica al guardar. Un campo numérico vacío también usa el predeterminado. Si Æven no acepta un valor, la tarjeta lo dice y conserva lo que escribiste para que puedas corregirlo.

## Las tarjetas

| Tarjeta | Qué puedes cambiar |
| --- | --- |
| **Shell** | Límites de cada comando que ejecuta Æven: **Tiempo límite por comando (ms)**, cuánto puede durar un comando antes de detenerlo, y **Límite de salida por flujo (bytes)**, cuánta salida se guarda en memoria; lo que pase de ahí se guarda en un archivo temporal en vez de perderse |
| **Ciclo del agente** | **Llamadas a herramientas en paralelo**: cuántas acciones puede hacer Æven a la vez cuando no dependen unas de otras |
| **Subagentes** | **Permitir que los agentes elijan modelos para los subagentes**, abajo |
| **Anidamiento de subagentes** | **Permitir que los subagentes creen subagentes**, abajo |
| **Búsqueda en sesiones** | **Buscar en el contenido de las sesiones**: activado, el campo de búsqueda de la barra lateral también mira dentro de tus conversaciones; desactivado, solo compara los nombres de sesiones y de espacios de trabajo. [La barra lateral](../using/sidebar.md) |
| **Búsqueda web** | **Máximo de búsquedas por solicitud**: cuántas veces puede buscar en la web una petición antes de tener que responder. La tarjeta también muestra si hay una clave de búsqueda configurada; las búsquedas pasan por tu cuenta de Æven, así que deja **Clave de API** y **Dirección del servicio** como están |

## Agentes auxiliares y sus modelos

Æven puede encargar parte de una tarea a un agente auxiliar —un subagente— que trabaja en su propia parte y luego informa. [Agentes auxiliares](../using/helper-agents.md)

De forma predeterminada, un auxiliar usa el modelo con el que se configuró o el de la conversación que lo inició. Activa **Permitir que los agentes elijan modelos para los subagentes** y Æven podrá elegir un proveedor, un modelo y un esfuerzo para cada auxiliar, pero solo entre los modelos que marques en **Modelos que los agentes pueden elegir**. Elige al menos uno y luego **Guardar**. El ajuste se aplica a las conversaciones que empiecen después de guardar. Si lo vuelves a desactivar, los modelos marcados se conservan para la próxima vez.

Un modelo marcado que ya no está disponible —se quitó su proveedor o se cerró la sesión de su suscripción— aparece en **Guardados pero no disponibles en este momento**, para que puedas desmarcarlo.

**Permitir que los subagentes creen subagentes** deja que un auxiliar encargue parte de su propio trabajo a otro auxiliar. Desactivado, que es lo predeterminado, un auxiliar termina su tarea él mismo y solo la conversación principal inicia auxiliares.

## Relacionado

- [Elegir un modelo](../using/models.md)
- [La barra lateral](../using/sidebar.md)
- [Trabajo que sigue en marcha](../using/background-jobs.md)
