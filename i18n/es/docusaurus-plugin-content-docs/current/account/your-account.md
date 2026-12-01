---
title: Tu cuenta
description: El menú del avatar, todas las formas de iniciar sesión, restablecer la contraseña, tu foto, la verificación en dos pasos y cerrar sesión.
---

# Tu cuenta

Una sola cuenta de Æven lleva tus conversaciones, tu memoria y tus ajustes a cada dispositivo en el que inicias sesión. Esta página trata de cómo entrar y de cómo mantenerla segura; [Planes y créditos](plans-and-credits.md) trata de lo que cuesta.

## El menú del avatar

Tu avatar está en la esquina de la ventana. Elígelo para:

| Elemento | Qué hace |
| --- | --- |
| Tu nombre y tu plan | Abre **Ajustes → Cuenta** |
| **Instalar app** | Solo en el navegador de un teléfono: pone Æven en tu pantalla de inicio. [Instalar e iniciar sesión](../getting-started/install-and-sign-in.md#en-tu-teléfono) |
| **Ajustes** | Abre los Ajustes. [Ajustes](settings.md) |
| **Idioma** | Cambia la aplicación entre 中文, English y Español. [Apariencia e idioma](appearance-and-language.md#idioma) |
| **Centro de ayuda** | Abre este centro de ayuda en tu idioma |
| **Cerrar sesión** | Cierra tu sesión en este dispositivo |

## Iniciar sesión {#iniciar-sesión}

La pantalla de inicio de sesión ofrece:

| Opción | Cómo funciona |
| --- | --- |
| **Iniciar sesión con correo** | Tu dirección de correo y tu contraseña |
| **Iniciar sesión con llave de acceso** | Tu dirección de correo y luego Touch ID, Face ID, Windows Hello, tu teléfono o una llave de seguridad. **Usar contraseña** vuelve a la contraseña |
| **Iniciar sesión con X**, **Iniciar sesión con Apple**, **Iniciar sesión con Google** | La cuenta que ya tienes allí |

En la aplicación de escritorio, el inicio de sesión con llave de acceso o con un proveedor se abre en tu navegador web. Cuando termina, la página del navegador dice **Sesión iniciada**; ciérrala y Æven sigue en su propia ventana.

Una llave de acceso sirve para iniciar sesión cuando ya has añadido una a tu cuenta, lo que ocurre al activar **Proteger con una llave de acceso**. Hasta entonces, Æven dice que ese correo aún no tiene una llave de acceso. [Cifrado de extremo a extremo](encryption.md)

Si la verificación en dos pasos está activada, Æven te pide después **Confirma que eres tú** con un código de tu aplicación de autenticación. ¿Perdiste la aplicación? Elige **Usar un código de recuperación**.

Tu sesión sigue iniciada en ese dispositivo hasta que la cierres.

## Crear una cuenta

Elige **Crear cuenta** en la pantalla de inicio de sesión y luego **Crear cuenta con correo** o uno de los proveedores.

Con correo, das tu dirección de correo y una contraseña de al menos 8 caracteres, con al menos un número, un carácter especial, una minúscula y una mayúscula. Æven te envía por correo un código de verificación; introdúcelo en **Verifica tu cuenta**. Si no llega, revisa la carpeta de spam o elige **Reenviar el código**.

La primera vez que inicias sesión, Æven te pregunta cómo quieres que te llame. Ese nombre es el que usa en todas partes a partir de entonces.

## ¿Olvidaste tu contraseña?

Elige **Iniciar sesión con correo** y luego **¿Olvidaste tu contraseña?**. Introduce tu correo y **Enviar el código**; Æven envía un código si existe una cuenta para esa dirección. Introduce el código y luego **Establece una contraseña nueva**.

### Mensajes al iniciar sesión {#mensajes-al-iniciar-sesión}

| Mensaje | Qué hacer |
| --- | --- |
| **La cuenta ya existe** | Ya hay una cuenta con ese correo. Inicia sesión con su contraseña o con el proveedor con el que se creó |
| Parece que la dirección de correo o la contraseña no son correctas | Revisa ambas o restablece la contraseña |
| **Verifica tu correo** | La dirección nunca se verificó. Va de camino un código nuevo; introdúcelo |
| **Bloqueado**: intentaste iniciar sesión demasiadas veces | Espera 15 minutos y vuelve a intentarlo |
| Introdujiste un código incorrecto demasiadas veces | Espera 15 minutos y pide un código nuevo |
| El código ha caducado | Pide un código nuevo |

## Tu foto y tu nombre

La parte superior de **Ajustes → Cuenta** muestra tu foto, tu nombre y tu dirección de correo. Elige la foto, o **Subir una foto**, para escoger una imagen PNG, JPEG o WebP; **Quitar la foto** vuelve a tu inicial. **Cerrar sesión** está al final de esa misma fila.

## Verificación en dos pasos

Con la verificación en dos pasos activada, iniciar sesión con contraseña o con un proveedor también pide un código de una aplicación de autenticación como Google Authenticator o 1Password. Quien conozca tu contraseña sigue sin poder entrar.

1. Abre **Ajustes → Cuenta** y busca **Seguridad de la cuenta**.
2. Activa **Verificación en dos pasos**.
3. Escanea el código QR con tu aplicación de autenticación (o elige **¿No puedes escanear? Introduce una clave de configuración**), escribe el código de seis dígitos que muestra y elige **Continuar**.
4. Guarda los códigos de recuperación: **Copiar los códigos de recuperación**, guárdalos en un lugar seguro y confirma **He guardado mis códigos de recuperación**.

Cada código de recuperación sirve una vez, en lugar de un código de la aplicación. Desactivar la verificación en dos pasos también pide un código, para que nadie que use tu computadora pueda quitarla en silencio.

| Mensaje | Qué significa |
| --- | --- |
| **Este código ya se usó.** | Espera a que la aplicación muestre el siguiente código |
| **Demasiados intentos. Inténtalo de nuevo en cinco minutos.** | Espera y vuelve a intentarlo |
| **Esta configuración o este inicio de sesión ha caducado.** | Elige **Empezar de nuevo** |

**Seguridad de la cuenta** también contiene tus llaves de acceso y la clave de recuperación que protegen tus datos sincronizados. [Cifrado de extremo a extremo](encryption.md)

## Cerrar sesión

Elige **Cerrar sesión** en el menú del avatar o en **Ajustes → Cuenta**. Cierra tu sesión en este dispositivo y vuelve a la pantalla de inicio de sesión.

## Relacionado

- [Planes y créditos](plans-and-credits.md)
- [Tus datos](your-data.md)
- [Cifrado de extremo a extremo](encryption.md)
