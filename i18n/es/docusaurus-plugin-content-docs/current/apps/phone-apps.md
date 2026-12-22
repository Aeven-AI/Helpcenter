---
title: Apps para el teléfono
description: Pide a Æven una app para iPhone y Android, mírala en un teléfono junto al chat, instálala en tu propio teléfono y lánzala en la App Store y Google Play.
---

# Apps para el teléfono

Æven construye apps de verdad para iPhone y Android, desde un solo proyecto. Describes la app, la pruebas en un teléfono junto a la conversación, la instalas en tu propio teléfono y la lanzas en la App Store y Google Play cuando está lista.

## Pídela

Di que es para tu teléfono:

> Haz una app para iPhone y Android para registrar lo que como. Fotografío mi comida, calcula las calorías, proteínas, carbohidratos y grasas, y puedo corregirlas antes de guardar. Muestra el total de hoy frente a mi objetivo.

La app puede usar la cámara y las fotos del teléfono, la ubicación, las notificaciones y la vibración. También puede [guardar datos y permitir iniciar sesión](../using/web-apps.md#data), y [usar IA](./ai-in-apps.md).

## Pruébala junto a la conversación

La app se abre en un teléfono en el [panel Archivos](../using/files-panel.md) y sigue cada cambio que hace Æven. Recórrela con el ratón. Los controles sobre el teléfono:

| Control | Qué hace |
| --- | --- |
| **Abrir en un simulador** | Ejecuta la app en un simulador de iPhone o un emulador de Android de tu ordenador. Solo en la aplicación de escritorio. [Teléfonos y simuladores](../using/devices.md) |
| **Cambiar a modo oscuro** / **Cambiar a modo claro** | Muestra cómo se ve la app en cada uno |
| **Girar la vista previa** | Pone el teléfono de lado |

Esta vista previa es la versión de la app para el navegador, así que algunas cosas solo se notan en un teléfono real o un simulador: la vibración, las notificaciones y el tacto del teclado y los gestos. Un simulador no tiene cámara real, así que prueba las fotos en tu propio teléfono.

## Ponla en tu propio teléfono {#install}

Pulsa **Instalar** encima del teléfono. **Prueba … en tu teléfono** tiene dos lados, **iPhone** y **Android**, cada uno con pasos numerados. La compilación continúa aunque cierres la ventana.

### Android

1. Elige **Empezar a compilar**. En Æven Web tarda alrededor de un minuto. En tu ordenador, la primera compilación tarda varios minutos y necesita Android Studio.
2. Escanea el código con la cámara de tu teléfono. Si la app se compiló en tu ordenador, el teléfono debe estar en la misma red Wi-Fi. Si Æven está abierto en el propio teléfono Android, la app se descarga ahí.
3. Abre la descarga e instálala. Android pregunta una vez si tu navegador puede instalar aplicaciones.

### iPhone

Apple te deja probar tu propia app con TestFlight, su aplicación para versiones de prueba. Necesitas un Mac con la aplicación de escritorio de Æven, Xcode y CocoaPods, y una cuenta de desarrollador de Apple de pago.

1. **Conecta tu cuenta de desarrollador de Apple.** En App Store Connect, crea una clave de equipo con el rol de administrador; después rellena **Issuer ID** e **ID de la clave** y elige el archivo `.p8` que descargaste. La clave se queda en tu ordenador. Æven nunca te pide tu contraseña de Apple.
2. **Añade la aplicación a App Store Connect.** Æven registra la app y te da su ID de paquete. En App Store Connect elige **Nueva app**, después iOS, y selecciona ese ID de paquete.
3. **Envíala a TestFlight.** Elige **Compilar y enviar**. La compilación tarda unos minutos, y después Apple la prepara, lo que suele tardar unos cuantos más.
4. **Instálala con TestFlight.** Escanea el código para obtener TestFlight en tu iPhone e inicia sesión allí con tu cuenta de desarrollador de Apple.

Después de cambiar la app, elige **Compilar de nuevo** para Android o **Enviar otra compilación** para iPhone.

## Lánzala en las tiendas {#launch}

Abre **Más opciones**, junto a **Instalar**, y elige **Lanzar aplicación**. Arriba está tu ficha para las tiendas: el icono, el nombre, la descripción y las capturas. Cambia cualquiera ahí mismo.

**Falta** enumera lo que queda: un icono, un nombre de hasta 30 caracteres, una descripción o 2 capturas. **Que Æven la prepare** escribe la petición en el cuadro de mensaje; envíala, y Æven lo hace a partir de las pantallas reales de la app.

Después elige una tienda:

- **App Store**: los mismos pasos que para tu propio iPhone, y al final **Envíala a revisión**. Elige la compilación en App Store Connect y envíala allí. El paso muestra después **En revisión**, **Publicada en la App Store** o **Apple pide cambios**.
- **Google Play**: elige **Compilar y descargar**, crea la aplicación en Google Play Console y añade el archivo a una nueva versión. Necesitas la aplicación de escritorio de Æven con Android Studio y una cuenta de desarrollador de Google Play. Haz las actualizaciones en el mismo ordenador: guarda la clave que firma el archivo, y Google solo acepta actualizaciones firmadas con ella.

Apple y Google deciden si aceptan una app, y te preguntan por la edad, la privacidad y el contenido. Solo tú puedes responder a eso.

Vender algo que se usa dentro de la app, como una versión premium, tiene que pasar por los sistemas de pago de las tiendas, que Æven todavía no puede configurar. [Cobrar en tu aplicación](./payments.md#phone-apps)

## Enséñasela a alguien {#share}

**Compartir**, lo primero en **Más opciones**, pone en línea la versión para el navegador, dibujada en un teléfono, en un enlace que se abre en cualquier sitio. Es la forma rápida de pedir opinión antes de que nadie instale nada.

## En Æven Web o en tu ordenador

| | Aplicación de escritorio | Æven Web |
| --- | --- | --- |
| Construir y ver la app | Sí | Sí |
| Instalarla en un teléfono Android | Sí, con Android Studio | Sí |
| Instalarla en un iPhone | En un Mac | No |
| Preparar la ficha para las tiendas | Sí | Sí |
| Compilar para la App Store | En un Mac | No |
| Compilar para Google Play | Sí, con Android Studio | No |
| Simuladores y emuladores | Sí | No |

Una app que empezaste en Æven Web se abre también en la aplicación de escritorio, así que puedes empezar en cualquier sitio y lanzarla desde tu ordenador. [Cómo trabajan juntos tus dispositivos](../using/devices-together.md)

## Cuando algo te detiene {#when-something-stops-you}

| Lo que ves | Qué hacer |
| --- | --- |
| **Instala Android Studio en tu ordenador, reinicia Æven e inténtalo de nuevo.** | Instala Android Studio, o crea la app de Android en Æven Web |
| **Las aplicaciones para iPhone se compilan en un Mac. Abre esta aplicación en Æven en un Mac para continuar.** | Abre la misma conversación en la aplicación de escritorio en un Mac |
| **Instala Xcode y CocoaPods en tu Mac, reinicia Æven e inténtalo de nuevo.** | Instala los dos y reinicia Æven |
| **Abre esta aplicación en Æven en tu ordenador para instalarla o lanzarla.** | Este paso necesita la aplicación de escritorio |
| **Apple rechazó la clave. Usa una clave de equipo con el rol de administrador que no se haya revocado.** | Crea una clave de equipo nueva en App Store Connect con el rol de administrador |
| Falla una compilación | Lee el motivo y cuéntaselo a Æven en la conversación: corrige la app |

## Relacionado

- [Crea una aplicación](./build-an-app.md)
- [IA en tu aplicación](./ai-in-apps.md)
- [Teléfonos y simuladores](../using/devices.md)
- [Sitios web y aplicaciones web](../using/web-apps.md)
