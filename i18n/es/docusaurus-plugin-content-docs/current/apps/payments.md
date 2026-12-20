---
title: Cobrar en tu aplicación
description: Deja que la gente pague con tarjeta en la aplicación que creaste, una vez o cada mes, con tu propia cuenta de Stripe — configúralo, pruébalo sin dinero real y ponlo en marcha.
---

# Cobrar en tu aplicación

La aplicación que creaste puede vender productos, cobrar una reserva o una suscripción mensual o anual. Los pagos pasan por Stripe y llegan a tu propia cuenta de Stripe. La gente paga en la página de Stripe, así que tu aplicación nunca maneja un número de tarjeta, y Æven no se queda con nada.

## Pídelo

> Que los clientes paguen al reservar, y dame una pantalla con todos los pagos.

> Añade una suscripción de 15 € al mes. Solo los miembros pueden abrir los vídeos.

## Conecta tu cuenta de Stripe

Æven te guía en la conversación. Necesitas una cuenta de Stripe, que creas en [stripe.com](https://stripe.com).

1. En el panel de Stripe, abre **Desarrolladores** y después **Claves de API**, y copia la **clave secreta** del modo de prueba. Empieza por `sk_test_`.
2. Pégala en la conversación donde creaste la aplicación. Æven la guarda de forma segura, la mantiene fuera de los archivos de la aplicación y no vuelve a mostrarla.
3. Æven añade los botones de compra, la lista de pagos y la conexión que avisa a tu aplicación cuando alguien ha pagado.

## Pruébalo sin dinero real

Con la clave de prueba no se cobra nada. Compra algo en tu propia aplicación con la tarjeta `4242 4242 4242 4242`, cualquier fecha futura y cualquier código. El pago debería aparecer en tu pantalla de pagos en unos segundos.

## Ponlo en marcha

1. Activa tu cuenta en Stripe, que te pide los datos de tu negocio y de tu banco.
2. Copia la clave secreta real, que empieza por `sk_live_`, y pégala en la conversación.
3. Di a Æven que empiece a cobrar de verdad, y pídele que quite los pagos de prueba.

## Qué podéis hacer tú y tus clientes

- **Los clientes** ven sus propios pagos. Los suscriptores tienen un botón para cambiar su tarjeta o dejar la suscripción; para ese botón, guarda una vez los ajustes del portal de clientes en Stripe, en **Configuración** y después **Facturación**.
- **Tú** ves todos los pagos, y puedes devolver uno desde tu propia pantalla tras una confirmación.
- **Correo**: pide uno para el comprador y otro para ti con cada pago. [Correo](../using/web-apps.md#mail)

Stripe cobra su propia comisión por cada pago.

## En una app para el teléfono {#phone-apps}

Una app para el teléfono puede cobrar así las cosas que se usan fuera de ella: un corte de pelo, una clase, un producto que envías. Apple y Google exigen sus propios sistemas de pago para lo digital que se usa dentro de la app, como una versión premium o niveles extra, y Æven todavía no puede configurarlos. En una aplicación web puedes vender las dos cosas.

## Dos formas de usar Stripe

Esta página trata de los clientes que pagan en tu aplicación. Para que el propio Æven consulte clientes, pagos y facturas en una conversación, activa el [conector](../connections/connected-apps.md) de Stripe. Son cosas separadas: una no configura la otra.

## Relacionado

- [Crea una aplicación](./build-an-app.md)
- [Sitios web y aplicaciones web](../using/web-apps.md)
- [Mensajes de WhatsApp desde tu aplicación](./whatsapp.md)
