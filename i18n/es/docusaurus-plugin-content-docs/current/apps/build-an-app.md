---
title: Crea una aplicación
description: Describe una aplicación en una frase y Æven la construye — un sitio web, una aplicación web o una app para iPhone y Android, con inicio de sesión, base de datos, IA que lee fotos, pagos y mensajes de WhatsApp.
---

# Crea una aplicación

Describe una aplicación en una frase y Æven la construye: las pantallas, el inicio de sesión, el lugar donde se guardan sus datos y la IA que lleva dentro. Funciona junto a la conversación mientras hablas de ella, y nunca ves código. Cuando está lista, la pones en la web, en tu teléfono o en las tiendas de aplicaciones.

> Haz un contador de calorías para mi teléfono. Saco una foto de mi comida, calcula las calorías y las proteínas, puedo corregirlas y veo mi total del día.

Esa frase basta. Æven elige un nombre y un aspecto, construye todo lo que la petición implica y te enseña la aplicación funcionando. Después dices qué cambiar.

## ¿Un sitio web o una app para el teléfono?

| | [Sitio web o aplicación web](../using/web-apps.md) | [App para el teléfono](./phone-apps.md) |
| --- | --- | --- |
| Va bien para | Algo que la gente encuentra y abre por su dirección: la web de un negocio, reservas, una tienda, un panel | Algo que la gente lleva encima y usa cada día: un registro, un diario, una herramienta para tu equipo en ruta |
| Funciona en | Cualquier navegador, en un ordenador o un teléfono | iPhone y Android, desde un solo proyecto |
| Cómo la consigue la gente | La **publicas** en una dirección terminada en `.aeven.app` | La **instalas** en tu propio teléfono y después la lanzas en la App Store y Google Play |
| Costes fuera de Æven | Ninguno | Apple y Google piden cada uno una cuenta de desarrollador tuya para estar en su tienda |

Si tu petición lo deja abierto, Æven pregunta una vez cuál de las dos quieres.

## Qué puede hacer una aplicación

| Tu aplicación puede | Por ejemplo | Más información |
| --- | --- | --- |
| Guardar datos | Reservas, pedidos, comidas, miembros, con pantallas que solo tú puedes abrir | [Datos que se guardan](../using/web-apps.md#data) |
| Permitir iniciar sesión | Con Google, X, Apple o correo | [Cómo inicia sesión la gente](../using/web-apps.md#sign-in) |
| Entender fotos y texto | Las calorías de la foto de una comida, el total de un recibo | [IA en tu aplicación](./ai-in-apps.md) |
| Crear imágenes | Enseñar a un cliente otro corte de pelo | [IA en tu aplicación](./ai-in-apps.md#pictures) |
| Cobrar | Vender productos, o una suscripción mensual, con Stripe | [Cobrar](./payments.md) |
| Enviar mensajes de WhatsApp | Avisar a los clientes que no vienen desde hace cuatro semanas | [Mensajes de WhatsApp desde tu aplicación](./whatsapp.md) |
| Enviar correo | Una confirmación de cada reserva, con un enlace para cancelarla | [Correo](../using/web-apps.md#mail) |
| Trabajar sola | Recordatorios cada mañana, un resumen cada lunes | [Trabajo a horas fijas](#set-times) |

Puedes pedir cualquiera de estas cosas al principio o añadirlas después: *"que la gente pague al reservar"*, *"quiero añadir una comida con una foto"*.

## Ideas para empezar

> Una web para mi peluquería con mi lista de precios, reservas en línea y una agenda que solo yo pueda ver. Los clientes pueden decir con sus propias palabras cuándo quieren venir.

> Una app para que mi equipo registre gastos: fotografiar el recibo, leer la tienda, la fecha y el importe, y que yo vea el total de cada uno por mes.

> Una tienda para mi cerámica con seis productos, pago con tarjeta y una lista de pedidos por enviar.

> Una zona de miembros para mi estudio de yoga con una suscripción mensual y vídeos que solo los miembros puedan abrir.

> Un registro de hábitos para mi teléfono, con un recordatorio cada noche y una racha que no quiera perder.

## Di lo que importa

- **Quién la usa y qué viene a hacer.** "Los clientes reservan un tratamiento", "mis conductores apuntan sus horas".
- **Qué necesitas ver tú.** Pide también tus propias pantallas: las reservas de hoy, los pedidos nuevos, quién ha pagado.
- **Qué tienes ya.** Adjunta tu logo, tu lista de precios o tus fotos, y van a la aplicación.
- **Qué sensación debe dar.** "Tranquila y clara, con fotos grandes" es suficiente.

Después usa la aplicación y di qué cambiar, una cosa o diez a la vez. Cada respuesta guarda la versión anterior, así que siempre puedes [volver atrás](../using/web-apps.md#go-back-to-an-earlier-version).

## Trabajo a horas fijas {#set-times}

Una aplicación puede hacer algo por sí sola a las horas que elijas, con todos los ordenadores apagados: *"cada mañana a las 9, envíame por correo las reservas de hoy"*. Di qué debe hacer y cuándo. Entre dos ejecuciones pasan al menos cinco minutos.

Para un trabajo que necesita criterio, o tus propias cuentas, usa un [bot](../automation/automations.md). Un bot tuyo puede leer y cambiar los datos de tu aplicación:

> Cada lunes a las 10, busca en la aplicación de mi salón los clientes que no han venido en un mes y redacta un mensaje personal para cada uno.

Pide el bot en la conversación donde creaste la aplicación, para que Æven pueda decirle cuál usar.

## Quién puede ver qué

Æven protege los datos de cada aplicación para que cada persona vea los suyos y solo tú veas los de todos. Antes de publicar una aplicación que guarda datos de otras personas, pregunta: *"¿quién puede ver qué en esta aplicación?"* Æven comprueba qué se puede abrir sin iniciar sesión y te lo dice. Pruébalo también tú, en una ventana privada del navegador donde no hayas iniciado sesión.

Las claves secretas, como la de Stripe, se guardan fuera de los archivos de la aplicación. Si alguna acaba en un archivo, la aplicación no se puede publicar hasta que Æven la mueva: **Los archivos de esta aplicación contienen una clave secreta que todos podrían leer. Pide a Æven que la mueva al servidor y vuelve a publicar.**

Los nombres, teléfonos y fotos de otras personas son datos personales. Tú respondes de tener su permiso y de cumplir las normas de privacidad de donde vives.

## Relacionado

- [Sitios web y aplicaciones web](../using/web-apps.md)
- [Apps para el teléfono](./phone-apps.md)
- [IA en tu aplicación](./ai-in-apps.md)
- [Enviar, transferir o compartir un proyecto](../using/share-a-project.md)
