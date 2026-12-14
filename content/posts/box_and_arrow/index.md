---
title: "Box and Arrow Is Enough"
date: 2026-12-11
description: "DBJ Method needs no diagram notation beyond box and arrow, plus one line of text that states what they mean."
tags: ["diagrams", "c4", "togaf"]
chapters: ["method"]
author: "Dusan B. Jovanovic"
draft: false
version: 0.1
cover:
  image: "cover.png"
lightbox: true
---

DBJ Method uses box and arrow diagrams. Nothing more.

## One line of text is the spec

A box or an arrow can stand for many things: a data flow, a dependency, a deployment or a call sequence. So every diagram carries one line of text that says what its boxes and arrows mean.

Example: *boxes = deployable services; arrows = synchronous calls.*

Nobody is expected to understand a diagram without that line. With it, nothing else is needed. Including some other diagraming spec.

Make the line hard to miss. Use a titled legend key, not a caption that readers will skip.

## Why not C4

[C4](https://c4model.com/) (Context, Container, Component, Code) is for software architecture. Its four levels zoom onto one software system. It has no business layer and no data layer. For DBJ BPT, Business domain and Product Domain, for example.

DBJ Method covers every category of architecture: business, product and technology. [TOGAF](https://www.opengroup.org/togaf) covers the same span. A notation that sees only software can't show it, "out of the box".

C4 fixes the zoom levels across all diagrams. DBJ Method keeps meaning local to each diagram and states it in that one line.

## DBJ Diagram is too simple*

| | |
|---|---|
| ![Conceptual, logical and physical architecture of the same Person/Email example, each with its own one-line context](boxandarrow.drawio.png) | A standard or method like DBJ Method, spans diagrams across the domain divide. Also spans multiple roles, that  assemble them into system-wide models. Each DBJ Method diagram explains it all with its own one-line context; the diagramming standard is overhead. <br/><br>(*) I love that remark: "Too simple". Pure [fear of simplicity](https://bonniehoinsights.com/2022/05/05/our-fear-of-simplicity/). |

## The same, in C4

| | |
|---|---|
| <figure><img src="boxandarrow.c4.png" alt="The same Person/Email example in C4 notation: System Context, Container and Deployment diagrams"></figure> | The Person/Email example above, redrawn to the C4 spec:<br/><br/><table><tr><th>Box and arrow</th><th>C4 diagram</th></tr><tr><td>Conceptual</td><td>System Context</td></tr><tr><td>Logical</td><td>Container</td></tr><tr><td>Physical</td><td>Deployment</td></tr></table><br/>C4 has no conceptual level. System Context is the closest, and it is still about a software system. <br/><br/>And there is a lot of C4 "paraphernalia". Some cognitive effort is in order here.|

What C4 adds (on a plate of an unsuspecting developer):

- A type tag on every element: `[Person]`, `[Software System]`, `[Container]`, `[Deployment Node]`.
- A description on every element.
- Relationships labelled "description [technology]".
- A key on every diagram, in place of the one line of context.
- New elements: a container and a system boundary at the Container level, and a node at the Deployment level.
