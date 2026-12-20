---
title: Mensajes de WhatsApp desde tu aplicación
description: Deja que la aplicación que creaste avise a tus clientes por WhatsApp desde el número de tu negocio, pare cuando lo pidan y te muestre sus respuestas — o deja que lo haga un bot desde tu propio número.
---

# Mensajes de WhatsApp desde tu aplicación

La aplicación que creaste puede enviar mensajes de WhatsApp por sí sola, por ejemplo a cada cliente que no viene desde hace cuatro semanas. Hay dos formas. Elige según a cuánta gente escribes.

| | Desde el número de tu negocio | Desde tu propio número vinculado |
| --- | --- | --- |
| Va bien para | Recordatorios a todos tus clientes | Unas pocas personas que te conocen |
| Quién envía | Tu aplicación, con todos los ordenadores apagados | Un [bot](../automation/automations.md) tuyo |
| Qué necesitas | Una cuenta para empresas con Meta, la compañía de WhatsApp | Tu número vinculado a Æven |
| Costes fuera de Æven | Meta cobra por cada recordatorio | Ninguno |
| Ten en cuenta | Meta aprueba antes el texto del recordatorio | WhatsApp puede bloquear un número que envía muchos mensajes que nadie pidió |

## Desde el número de tu negocio

Pídelo en la conversación donde creaste la aplicación:

> Envía un recordatorio por WhatsApp a cada cliente que no viene desde hace cuatro semanas, entre las 10 y las 12 de la mañana. Que puedan responder STOP, y enséñame lo que contestan.

### Qué configuras con Meta

Æven te guía paso a paso. Resérvale tiempo: es la configuración más larga de todas estas páginas.

1. Una cuenta de empresa con Meta, con WhatsApp añadido, el número de teléfono de tu negocio y un método de pago. **Compruébalo antes de usar un número que ya está en la aplicación de WhatsApp: puede dejar de funcionar allí.**
2. Unas claves de Meta; Æven te dice dónde encontrarlas. Las pegas en la conversación; Æven las guarda de forma segura y no vuelve a mostrarlas.
3. El texto del recordatorio, como *"Hola, Anna, ¡cuánto tiempo! ¿Te gustaría volver? Responde STOP para no recibir más recordatorios."* Meta lo aprueba antes, normalmente en un día.

### Qué hace la aplicación

- **Pide permiso.** Solo reciben recordatorios los clientes que aceptaron; la ley y WhatsApp lo exigen. Æven añade a tu formulario de reserva una casilla que marcan los propios clientes.
- **Para cuando se lo piden.** Quien responde STOP no recibe más recordatorios hasta que vuelva a aceptar.
- **Recuerda una vez.** Un cliente recibe un recordatorio por cada visita, y ninguno si ya tiene cita.
- **Te lo muestra todo.** Tu propia pantalla enumera a quién le toca, qué se envió, qué falló y por qué, y qué escribieron los clientes.
- **Puedes responder desde esa pantalla** en las 24 horas siguientes al último mensaje de un cliente. Si lo pides, la aplicación también puede responder con horas libres y tu página de reservas.

Antes de enviar los primeros recordatorios, Æven te enseña la lista de quienes recibirían uno y espera tu sí.

## Desde tu propio número vinculado

1. Vincula tu número en **Ajustes → Conectores → WhatsApp**. [Vincular un número de WhatsApp](../connections/email-and-chat-accounts.md#whatsapp)
2. En la conversación donde creaste la aplicación, pide un bot:

> Cada lunes a las 10, busca en esta aplicación los clientes que no han venido en un mes y que aceptaron recibir mensajes. Envía a cada uno un WhatsApp corto y amable desde mi número, y anota en la aplicación que ya se les avisó.

3. Lee el bot antes de confirmarlo: al confirmarlo, le dejas enviar esos mensajes sin preguntar cada vez. [Qué puede hacer un bot](../automation/bot-permissions.md)

## Cuando los recordatorios no llegan {#when-reminders-do-not-arrive}

| Lo que ves | Qué significa |
| --- | --- |
| No se envía nada | Meta aún no aprobó el texto, o una clave caducó. Pide a Æven que lo compruebe; los clientes siguen en la lista |
| Falló un recordatorio | Tu pantalla muestra el motivo, como un número sin WhatsApp |
| Un cliente no está en la lista | No aceptó, dijo STOP, tiene una cita, o su número no lleva prefijo de país, como +34 |

## Relacionado

- [Crea una aplicación](./build-an-app.md)
- [Cuentas de correo y de chat](../connections/email-and-chat-accounts.md)
- [Bots que vale la pena configurar](../tips/useful-bots.md)
