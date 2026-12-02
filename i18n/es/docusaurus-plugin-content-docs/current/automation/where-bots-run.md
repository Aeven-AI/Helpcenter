---
title: Dónde se ejecuta un bot
description: Æven Cloud o una de tus computadoras — cómo lo decide Æven, cómo elegir tú el sitio y qué pasa con un bot de tu computadora mientras Æven está cerrado.
---

# Dónde se ejecuta un bot

Cada bot muestra **Se ejecuta en** en su tarjeta. Dónde se ejecuta decide si sigue funcionando con tu computadora apagada.

## Æven Cloud o tu computadora

- Un bot que no necesita nada de tu computadora — solo la web y tus cuentas conectadas — se ejecuta en **Æven Cloud**, así que sigue funcionando con tu computadora apagada.
- Un bot que usa tus archivos, tu navegador o tus apps se ejecuta en **tu ordenador**, mientras Æven está abierto allí. Su página dice qué necesita: *Este bot se ejecuta en tu ordenador porque usa tu navegador.*

Lo que un bot necesita de tu computadora se muestra al [crearlo](./create-a-bot.md), y lo confirmas junto con la tarea.

| **Se ejecuta en** muestra | Significado |
| --- | --- |
| **Æven Cloud** | Se ejecuta en la nube |
| **Tu ordenador** | Se ejecuta en una computadora tuya con Æven abierto |
| El nombre de una computadora | Elegiste esa computadora concreta |
| **Tu ordenador (sin configurar)** | Necesita una computadora, y ninguna de las tuyas tiene Æven todavía. [Instala la app e inicia sesión](../getting-started/install-and-sign-in.md) |

En **Se ejecuta en**, dentro de su tarjeta **Avanzado**, la página del bot explica el motivo en una frase:

| La página dice | Cuándo |
| --- | --- |
| *Este bot se ejecuta en Aeven Cloud, así que sigue funcionando con tu ordenador apagado.* | Se ejecuta en Æven Cloud |
| *Este bot se ejecuta en tu ordenador porque usa tu navegador. Se ejecuta mientras Aeven está abierto allí.* | Necesita tus archivos, tu navegador o tus apps |
| *Este bot se ejecuta en tu ordenador mientras Aeven está abierto allí.* | No necesita nada de tu computadora, pero tu cuenta no tiene Æven Cloud para ejecutarlo |
| *Mantienes este bot en tu ordenador. Se ejecuta mientras Aeven está abierto allí.* | Pediste que se ejecute en tu computadora |
| *Este bot se ejecuta en Mac del estudio mientras Aeven está abierto allí.* | Elegiste una computadora concreta |
| *Ninguno de tus ordenadores tiene Aeven todavía. Instala la app de Aeven e inicia sesión para ejecutar este bot.* | Necesita una computadora y ninguna de las tuyas tiene Æven todavía |

Si no elegiste tú el sitio y Æven Cloud se salta una ejecución programada, una de tus computadoras con Æven abierto puede hacerla en su lugar. Æven Cloud ejecuta hasta 16 de tus bots a la vez.

## Elegir dónde se ejecuta {#choose}

1. Abre el bot y baja hasta **Avanzado**. En **Se ejecuta en**, elige **Elegir dónde se ejecuta**.
2. **Dónde se ejecuta este bot** muestra primero **Æven Cloud** y luego cada una de tus computadoras; una sin nombre aparece como **Dispositivo sin nombre**. **Actual** marca dónde se ejecuta ahora.
3. Elige un sitio. El cuadro se cierra y la página del bot lo nombra, por ejemplo *Este bot se ejecuta en Mac del estudio mientras Aeven está abierto allí.*

Cada sitio dice si puede encargarse del bot:

| Estado | Significado |
| --- | --- |
| **Se ejecuta aunque tus ordenadores estén apagados** | Æven Cloud puede encargarse |
| **Este equipo** | La computadora en la que estás |
| **En línea**, **Desconectado**, **Visto por última vez hace 2 h** | Otra computadora, y cuándo estuvo conectada por última vez. Se puede elegir una computadora desconectada; el bot se ejecuta allí cuando vuelva |
| **Necesita tus archivos** (o tu navegador, tus apps) | El sitio no puede darle al bot lo que usa, así que no se puede elegir. Æven Cloud nunca se encarga de un bot que necesita tu computadora |
| **Actualiza Aeven allí para ejecutar bots** | El Æven de esa computadora es demasiado antiguo para ejecutar bots |

Si la computadora en la que estaba el bot sale de tu cuenta, la página dice *El escritorio donde se ejecutaba este bot ya no está en tu cuenta. Elige dónde se ejecuta.*

Si eliges **Ejecutar ahora** en un sitio donde el bot no puede ejecutarse, Æven lo dice — por ejemplo *This bot needs your computer. Run it from Aeven on that computer.*

## Mientras Æven está cerrado {#while-aeven-is-closed}

Un bot que se ejecuta en tu computadora necesita Æven abierto allí. Con **Ajustes → General → Ejecutar en segundo plano** activado —lo predeterminado—, cerrar la ventana no lo detiene; salir de la app sí. [La aplicación de escritorio](../account/desktop-app.md#ejecución-en-segundo-plano)

Si a la hora programada la computadora estaba en reposo o Æven cerrado, el bot solo se recupera si vuelve **en los 15 minutos siguientes**. Pasado ese plazo, la ejecución queda como **Omitida** y el bot espera a su próxima hora; varias horas perdidas nunca se acumulan en varias ejecuciones. Un bot que no deba perder su hora debe ejecutarse en Æven Cloud.

## Relacionado

- [Bots](./automations.md)
- [Crear o cambiar un bot](./create-a-bot.md)
- [Cómo trabajan juntos tus dispositivos](../using/devices-together.md)
- [Instalar e iniciar sesión](../getting-started/install-and-sign-in.md)
