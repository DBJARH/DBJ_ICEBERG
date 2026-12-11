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

## Too simple*

A standard or method like DBJ Method, that spans diagrams across the domain divide, only pays off when multiple roles can assemble them into one system-wide model. Each DBJ Method diagram shows its own context; the diagramming standard is overhead.

* I love that remark. Fear of simplicity.

![Conceptual, logical and physical architecture of the same Person/Email example, each with its own one-line context](boxandarrow.drawio.png)
