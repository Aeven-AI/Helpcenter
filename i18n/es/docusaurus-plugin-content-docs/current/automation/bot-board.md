---
title: Crea un equipo de bots
description: "Paso a paso: uno investiga, uno redacta y uno revisa."
---

# Crea un equipo de bots

Un **tablero** permite que los bots se pasen trabajo y compartan un presupuesto. Este ejemplo crea una nota semanal de mercado.

## 1. Describe los tres bots

Abre **Bots** y envía cada uno desde el compositor, confirmando cada vez:

> Crea un bot llamado Investigador. Cada lunes a las 7:00, busca qué cambió la semana pasada en las empresas que sigo, con fuentes.

> Crea un bot llamado Redactor. Cuando le pasen la investigación, conviértela en una nota de una página en lenguaje sencillo.

> Crea un bot llamado Revisor. Cuando le pasen un borrador, comprueba cada afirmación con sus fuentes y enumera qué corregir.

## 2. Ponlos en un tablero

En **Tableros** — aparece en cuanto tienes al menos dos bots — elige **Nuevo tablero**. Pone una petición en el compositor; añade esto y envíala:

> Investigador pasa sus hallazgos a Redactor. Redactor pasa el borrador a Revisor y espera el resultado. Como máximo una ejecución a la vez, y un límite diario de tokens.

Æven te muestra el tablero antes de guardarlo: quién pasa trabajo a quién y el presupuesto.

## 3. Ejecútalo

Elige **Ejecutar ahora** en Investigador. La tarjeta del tablero muestra cómo cada paso de la cadena pasa de **En espera** a **En ejecución** y a **Hecho**, con los tokens usados. Cada ejecución es una conversación normal que puedes abrir y leer.

## 4. Ajusta

Abre un bot y escribe solo el cambio, por ejemplo *«que la nota no pase de 300 palabras»*. Si un paso termina como **No terminó** o **Rechazado**, abre esa ejecución: dice el motivo. Detener una ejecución detiene el resto de su cadena.

## Relacionado

- [Tableros](./boards.md)
- [Bots que vale la pena configurar](../tips/useful-bots.md)
