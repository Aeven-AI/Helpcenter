---
title: Teléfonos y simuladores
description: Configura una vez el emulador de dispositivos, abre un simulador de iOS o un emulador de Android junto a la conversación, úsalo tú o deja que Æven lo maneje.
---

# Teléfonos y simuladores

Cuando el trabajo es una pantalla de teléfono, Æven puede mostrarla y manejarla. Ejecuta los simuladores de iOS y los emuladores de Android que ya tienes instalados en tu computadora, transmite la pantalla a la barra lateral derecha y te deja recorrerla a ti, o a Æven.

Forma parte de la aplicación de escritorio, en macOS, Windows y Linux. Los simuladores de iOS necesitan un Mac con Xcode; los emuladores de Android necesitan Android Studio con al menos un dispositivo virtual. En Æven Web, al elegirlo te ofrece continuar en la aplicación de escritorio. [Tu escritorio desde Æven Web](desktop-from-web.md#when-something-needs-the-desktop-app)

## Configúralo una vez

Abre la barra lateral derecha y elige **Emulador de dispositivos**. La primera vez, **Configurar dispositivos** te guía por tres pasos. No se instala nada hasta que activas algo.

| Paso | Qué decides |
| --- | --- |
| **Centro de dispositivos** | **Activar el centro de dispositivos**: activa **Activar el centro de dispositivos** y Æven instala e inicia la parte que transmite las pantallas de simuladores y emuladores a la aplicación (**Instalando el centro de dispositivos…**, **Iniciando el centro de dispositivos…**). **El centro de dispositivos está listo.** indica que puedes seguir |
| **Simuladores** | **Comprobar la compatibilidad de simuladores** muestra lo que Æven encontró para iOS y para Android: **Xcode y el simulador de iOS están disponibles.**, **El SDK de Android y el emulador están disponibles.**, o lo que falta (abajo). Con una plataforma basta: *Puedes usar cualquiera de las dos plataformas. Corregir una plataforma que falta no bloquea la otra.* Corrige lo que necesites y pulsa **Comprobar de nuevo** |
| **Acceso del agente** | **Permitir el control del agente**: activa **Permitir que el modelo controle dispositivos** si quieres que Æven abra, use y capture dispositivos por ti. Æven prepara las herramientas que necesita (**Instalando las herramientas del agente…**, **Iniciando las herramientas del agente…**) hasta **Las herramientas del agente están listas.** *Deja esto desactivado para conservar los controles manuales de dispositivos sin dar acceso al modelo.* |

Lo que el paso **Simuladores** puede decir que falta:

| Mensaje | Qué hacer |
| --- | --- |
| **Xcode está instalado, pero no hay ningún simulador de iOS disponible. Instala un runtime en Ajustes de Xcode → Componentes.** | Instala un runtime de simulador en Xcode y pulsa **Comprobar de nuevo** |
| **El SDK de Android está instalado, pero no existe ningún dispositivo virtual. Crea uno en Android Studio → Administrador de dispositivos.** | Crea un dispositivo virtual en Android Studio y pulsa **Comprobar de nuevo** |
| **No se detectó la compatibilidad con iOS.** o **No se detectó la compatibilidad con Android.** | Instala Xcode (solo en Mac) o Android Studio y pulsa **Comprobar de nuevo** |

Elige **Listo**. **Cancelar** en el primer paso cierra la configuración sin cambiar nada.

## Abrir un dispositivo

Después de la configuración, **Emulador de dispositivos** muestra **Elegir un dispositivo** con dos listas, **Simuladores de iOS** y **Emuladores de Android**, cada dispositivo con la versión que ejecuta. Mientras busca, el panel dice **Buscando dispositivos…** (**Instalando compatibilidad de dispositivos…** mientras Æven instala lo que necesitan los dispositivos). Los que ya están en marcha aparecen primero, marcados con un punto. Elige uno: un dispositivo apagado se inicia (**Iniciando dispositivo…**), uno en marcha se abre (**Abriendo dispositivo…**) y su pantalla aparece junto a la conversación tras **Conectando video…**. La pestaña toma el nombre del dispositivo.

Una [app para el teléfono](../apps/phone-apps.md) que creas con Æven se abre aquí directamente: elige **Abrir en un simulador** encima de su vista previa.

## Usarlo

Haz clic para tocar, arrastra para deslizar o desplazarte, y escribe con tu teclado mientras la pantalla tiene el foco. En un emulador de Android, Escape funciona como Atrás.

Los botones sobre la pantalla:

| Botón | Qué hace |
| --- | --- |
| **Inicio** | El botón de inicio del dispositivo |
| **Atrás**, **Recientes** | La navegación propia de Android (solo emuladores de Android) |
| **Girar** | Gira la pantalla (solo simuladores de iOS; en Android, usa **Herramientas → Orientación**) |
| **Herramientas** | Abre el panel para probar una app: enlaces, apariencia, accesibilidad, ubicación, permisos y más. [Herramientas del dispositivo](device-tools.md) |
| **Todos los dispositivos** | Vuelve a la lista. El dispositivo sigue en marcha |
| **Apagar** | Apaga el dispositivo y vuelve a la lista |

Cerrar la pestaña también deja el dispositivo en marcha, así que sigue ahí la próxima vez que lo abras.

## Dejar que Æven lo maneje

Con **Permitir que el modelo controle dispositivos** activado, pide en la conversación: «abre la pantalla de ajustes en el simulador de iPhone y activa las notificaciones», «instala la compilación y recorre el registro», «qué hay en pantalla ahora». Æven inicia el dispositivo que necesita, y su pantalla se abre sola en la barra lateral derecha para que lo veas. Sigue las mismas [aprobaciones](approvals.md) que cualquier otra acción.

Pide una captura de pantalla y llega a la conversación como imagen, lista para adjuntarla a un mensaje o meterla en un documento. [El cuadro de mensaje y los adjuntos](chat-and-attachments.md)

## Cuando algo falla

- **No se encontraron simuladores ni emuladores en esta máquina.** — no hay ninguno instalado. En un Mac, instala un runtime de simulador en Ajustes de Xcode → Componentes; en cualquier computadora, crea un dispositivo virtual en el Administrador de dispositivos de Android Studio. Luego elige **Actualizar dispositivos** (la flecha circular sobre la lista).
- **No se encontraron dispositivos virtuales de Android. Crea uno en el Administrador de dispositivos de Android Studio y luego actualiza.** — los simuladores de iOS están, pero Android aún no tiene ningún dispositivo virtual.
- **El centro de dispositivos no pudo iniciarse.** — elige **Reintentar**. Si sigue fallando, sal de Æven por completo y vuelve a iniciarlo.
- **Falló la transmisión.** o una pantalla negra — elige **Reconectar**. El dispositivo conserva su estado.
- **Tu sesión terminó. Recarga la página para iniciar sesión de nuevo.** — la pantalla se detuvo porque tu sesión de Æven terminó. Vuelve a iniciar sesión y abre el dispositivo.
- **La entrada se desconectó, reconectando…** — la pantalla se sigue viendo, pero los toques y los botones esperan hasta que vuelve la conexión. Se reconecta sola.

## Relacionado

- [Apps para el teléfono](../apps/phone-apps.md)
- [Herramientas del dispositivo](device-tools.md)
- [Lo que Æven pregunta antes de actuar](approvals.md)
- [El cuadro de mensaje y los adjuntos](chat-and-attachments.md)
