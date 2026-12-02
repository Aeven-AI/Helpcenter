---
title: Iniciar un bot desde otro servicio
description: Da a un bot una dirección y una clave privadas para que un formulario, una alerta u otro servicio pueda iniciarlo, conecta un repositorio de GitHub con la Payload URL y el secreto, y sustituye o quita la clave.
---

# Iniciar un bot desde otro servicio

Algo de fuera de Æven puede iniciar un bot: un formulario, una alerta de monitorización, un script o un repositorio de GitHub. Las dos formas están en la tarjeta **Avanzado** del bot. Abre **Bots**, selecciona el bot y baja hasta **Avanzado**.

## Disparador externo {#inbound-trigger}

En **Disparador externo**, un bot que no tiene uno dice *Un servicio externo puede iniciar este bot con una dirección y una clave privadas.*

1. Elige **Crear webhook**.
2. La sección dice ahora *Envía una petición a esta dirección con la clave para iniciar una ejecución. Trata la clave como una contraseña.* y muestra una **Dirección** y una **Clave**. Usa el botón de copiar de cada una — **Copiar dirección**, **Copiar clave** — y **Copiada** lo confirma. La clave se muestra en parte oculta.
3. En el otro servicio, configúralo para que envíe sus peticiones a esa dirección con esa clave.

Cada petición con la clave inicia una ejecución, y lo que se envió llega a la ejecución como información con la que trabajar, nunca como instrucciones. Una petición puede llevar hasta 8 KB; una más grande se rechaza. Un bot en pausa rechaza las peticiones, y un bot que ya se está ejecutando sigue su ajuste [Mientras se ejecuta](./what-wakes-a-bot.md#while-it-is-running).

Trata la clave como una contraseña:

- **Nueva clave** pregunta antes, en **Sustituir la clave del webhook**. La clave nueva sustituye a la actual, y las peticiones que aún usen la anterior se rechazan.
- **Quitar webhook** también pregunta antes. Las peticiones a la dirección se rechazan hasta que vuelvas a elegir **Crear webhook**.

## GitHub {#github}

Un bot que se activa con actividad en GitHub muestra una sección **GitHub** con una **Payload URL** y un **Secreto**, cada uno con su botón de copiar.

1. Copia los dos.
2. En la configuración del repositorio en GitHub, añade un webhook con esa Payload URL, el tipo de contenido `application/json` y ese secreto.
3. Guárdalo. La entrega de prueba de GitHub se responde sin iniciar ninguna ejecución.

Di qué eventos y acciones importan al crear el bot — *«cuando se publique una release»* lo activa una vez por release, no con cada edición del borrador previa. Una entrega repetida de GitHub inicia una sola ejecución, y un bot en pausa rechaza las entregas.

## Qué dirección funciona desde fuera {#which-address}

La dirección y la clave pertenecen al sitio donde las estás viendo, y cada sitio tiene su propio par para el mismo bot:

- Las direcciones que muestra [chat.aeven.io](https://chat.aeven.io) son accesibles para servicios externos como GitHub.
- La dirección que muestra la aplicación de escritorio apunta a tu propia computadora, así que solo los programas de esa computadora pueden enviarle peticiones.

Copia la dirección y la clave del mismo sitio.

## Relacionado

- [Qué activa un bot](./what-wakes-a-bot.md)
- [Bots](./automations.md)
- [Bots que vale la pena configurar](../tips/useful-bots.md)
