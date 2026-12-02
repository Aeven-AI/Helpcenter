---
title: Herramientas del dispositivo
description: "Prueba una app en un simulador o emulador: abre enlaces, cambia la apariencia y la accesibilidad, simula una ubicación, concede permisos y envía una notificación push."
---

# Herramientas del dispositivo

Con un simulador de iOS o un emulador de Android abierto junto a la conversación, **Herramientas**, en la fila sobre la pantalla, abre un panel para probar una app en él. Cuando la barra lateral es ancha, el panel se coloca junto a la pantalla; cuando es estrecha, flota sobre ella. **Cerrar herramientas** lo guarda. [Teléfonos y simuladores](devices.md)

El panel lee los ajustes actuales del dispositivo al abrirse, y cada cambio que haces muestra el valor que confirma el dispositivo.

## App

| Control | Qué hace |
| --- | --- |
| **En primer plano** | Nombra la app que está delante |
| **Terminar**, **Reiniciar** | Cierra la app que está delante, o la vuelve a iniciar |
| **https://… o myapp://** con **Abrir** | Abre una dirección web, o un enlace a tu propia app, en el dispositivo |
| **Bundle ID para iniciar** (iOS) o **Nombre del paquete para iniciar** (Android) con **Iniciar** | Inicia una app instalada por su identificador |

## Simulador o Emulador

La sección se llama **Simulador** en iOS y **Emulador** en Android.

| Ajuste | Opciones | Dónde |
| --- | --- | --- |
| **Apariencia** | **Claro**, **Oscuro** | Ambos |
| **Tamaño del texto** | **Pequeño**, **Predeterminado**, **Grande**, **Muy grande** | Ambos |
| **Liquid Glass** | **Transparente**, **Tintado** | iOS, en las versiones que lo tienen |
| **Filtro de color** | **Ninguno**, **Escala de grises** y tres filtros para daltonismo: **Rojo / verde (protanopía)**, **Verde / rojo (deuteranopía)**, **Azul / amarillo (tritanopía)** | iOS |
| **Orientación** | **Girar a…** **Vertical**, **Horizontal izquierda**, **Boca abajo**, **Horizontal derecha** | Android |
| **Reducir movimiento** | Activado o desactivado | Ambos |
| **Aumentar contraste**, **Reducir transparencia**, **Mostrar bordes**, **VoiceOver** | Activado o desactivado | iOS |
| **Red** | Activada o desactivada, para ver cómo se comporta tu app sin conexión | Android |

## Accesibilidad

**Superponer marcos de elementos** dibuja un recuadro, con su etiqueta, alrededor de cada elemento que la pantalla expone a la accesibilidad, y lo actualiza cada dos segundos. Los botones sin etiqueta y los controles superpuestos se ven de un vistazo.

## Ubicación

Escribe una **Latitud** y una **Longitud** y elige **Establecer**, o elige una ciudad en **Preajuste…** (San Francisco, Nueva York, Londres, Estocolmo, Tokio), que se aplica al instante. En iOS, **Borrar** devuelve al simulador su propia ubicación.

## Permisos

Elige un permiso y luego **Conceder** o **Revocar**. En iOS, **Restablecer** lo devuelve a «aún no preguntado», así que la app vuelve a pedirlo. El cambio se aplica a la app que está delante, salvo que escribas el identificador de otra app en **App ID**.

iOS ofrece cámara, micrófono, fotos, contactos, calendario, recordatorios, ubicación, notificaciones, movimiento, biblioteca multimedia y Face ID; Android ofrece los mismos sin recordatorios, biblioteca multimedia ni Face ID.

## Notificación push (iOS)

Escribe el **Texto de la alerta** y elige **Enviar**: la app que está delante la recibe como notificación push. Sin ninguna app abierta, el panel dice **Primero abre una app.**

## Registro de eventos (iOS)

Abre **Registro de eventos** para seguir lo que informa el simulador mientras lo usas, con lo más reciente abajo, hasta los últimos cien eventos; **Todavía no hay eventos.** hasta que llega el primero. Ciérralo para dejar de seguirlo.

## Relacionado

- [Teléfonos y simuladores](devices.md)
- [El cuadro de mensaje y los adjuntos](chat-and-attachments.md)
