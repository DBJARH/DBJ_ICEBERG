---
title: "Workflow Species"
date: 2026-07-30
version: 0.1
description: "\"Workflow\" names (at least) three different things your organization owns. Confusing them is why engineering tools get mistaken for strategy."
tags: ["BPT", "architecture", "DBJ Method", "workflow"]
chapters: ["bpt"]
author: "Dusan B. Jovanovic"
cover:
  image: "dbj_bpt_left_to_right.png"
lightbox: true
---

{{< callout type="important" >}}
When someone says "we have a workflow for that," they mean one of (at least) three things. Ask which. The answer tells you whether you are looking at a business decision, a description of one, or a piece of plumbing.
{{< /callout >}}

## One word, three jobs

Start with something older than software.

A **workflow** was a paper routing slip. A form moves desk to desk: approve, stamp, forward to accounting. Each desk does one step. The slip records where it is and what has already happened to it. If a clerk quits mid-task, someone finds the slip in the in-tray and picks it up, because the state is written on it.

That is the whole idea. Steps, order, a record of position, and a rule for what happens when someone drops it.

Every modern use of the word is a descendant of that slip, but they have drifted so far apart that they now name different things owned by different people:

<span id="three-way-split"></span>

1. **The operational loop.** The rhythm by which your organization decides what to build and confirms it was worth building. In [DBJ Method](https://method.dbj.org/) this is [BPT](https://method.dbj.org/bpt). It is governance — the "what" and the "why." It is not a diagram and not code, and it is the only one of the three the board actually owns.

2. **The description.** A business analyst's diagram of a process, drawn so that stakeholders agree on what the process *is* before anyone builds it. This is the Product domain's tool. It exists to be read by humans and handed to engineers.

3. **The plumbing.** Software that keeps track of long-running work — which step a job reached, what to do when a server dies mid-job. It lives entirely in Technology. It is optional. Products get built without it.

These are not three views of one thing. They sit at different levels of abstraction, they are owned by different people, and they fail in different ways.

## Why the confusion is expensive

Because the word is shared, the plumbing gets mistaken for the governance.

An engineering team adopts a workflow engine and reports that the company "now has workflow." A board hears that a process problem has been addressed. It has not. A tool was installed in Technology. The operational loop — who decides, on what evidence, how often — is untouched.

The reverse costs just as much. A business rule changes at the loop level. The description in Product needs updating. The plumbing in Technology usually does not, because it executes whatever logic it is handed; it does not know what the logic *means*. Teams that conflate the layers rebuild the plumbing every time a policy changes, and cannot explain why the bill keeps arriving.

Lower levels do not redefine higher ones. That is the general principle, and it is the same reason architecture is not a system — architecture is the formal *description* of a system.

{{< callout type="tip" >}}
In a vendor conversation, "we have a workflow for that" is not an answer. If it is a diagramming tool, that belongs to Product. If it is an execution engine, that belongs to Technology — useful, optional, replaceable. Neither is your operational loop.
{{< /callout >}}

## And a fourth that took the name

There is a fourth thing wearing this word, and it is the one causing the most noise right now.

Around 2019 a category of software started calling itself **durable execution** — and, interchangeably, "workflow." It is not a workflow in any of the three senses above. It solves one narrow engineering problem: a program running in memory forgets everything when it crashes, so the work needs to be written down somewhere that survives the crash.

It does not describe a process or govern anything. It keeps a record so that work survives a crash. That is worth understanding, and it is worth keeping out of this taxonomy — the name is a historical accident and it has cost a great deal of clarity.

That story is its own post: **[Durable Execution Is Not a Workflow]({{< relref "/posts/durable-execution" >}})**.

## The takeaway

When a customer's engineers say "we have a workflow for that," ask which one they mean. Exactly the same when they say "we have an architecture for that." They usually don't.

Once you separate the three by the level of abstraction they cover, most of the confusion dissolves on its own — and the fourth stops pretending to be strategy.

---

## Appendix — the technical cut

For readers who want the engineering framing rather than the governance one.

### Three way split

They confused the three, here is some clearup.

<!-- ![The BPT operating model](https://method.dbj.org/visuals/dbj_bpt/dbj-bpt-opmodel-clogs.png) -->

<br/>
<span id="wfl2026">**WFL2026**</span>
<br/>

1. Workflows modern in 2026;  — our label for the implementation artifact, the plumbing above. 
   1. [Dapr](https://dapr.io/), [Temporal](https://temporal.io/) and relatives: code-first durable orchestrations for distributed systems, promising persistent state, survived crashes, managed retries. These exists because developers have hard time with modern applications constellations of microservices and AI agents landing in production as containers, and something has to track where each one is *right now*. These Live entirely in **Technology (T)**. Optional.
      1. **Important and obfuscated by marketing**: `Dapr` is a development time artifact. It "disappears" on deployments. I am not familiar with `Tamporal`.
2. **The analytical workflow** — [Cawemo](https://cawemo.com/), [BPMN](https://www.omg.org/spec/BPMN/). 
   1. A description used to align stakeholders, belonging to **Product (P)**, produced by business analysts in a form the T domain can consume. Strictly speaking **Business (B)** does not need this tool; TOGAF's Business Architecture is one segment among eight, and workflow is barely in it.
3. **DBJ Method** — is not a workflow. The BPT is the governance structure that deliberately decouples B from T with P as the bridge. But in there is a simple top level workflow; I think very useful, for reaching the common ground.
  - <img src="boxandarrow.workflow.drawio.png" alt="Swimlane workflow: Business declares at the Conceptual stage, Product carries Logical and Physical refinement, Engineering implements at the Implementation stage" style="max-width:50%">
    - because it is generic and simple it is strong and feasible


### BPT Domains are decoupled

Therefore in BPT the implementation artifacts do not leak.

[WFL2026](#wfl2026) sits in T (because they are dev time tools). If a business rule changes at the BPT loop top level, the logical flow in P might need updating — but the physical workflow in T is a black box that executes whatever logic it is given. The top level loop does not notice. [WFL2026](#wfl2026) consists of implementation artifacts at a lower level of granularity.

Treating [WFL2026](#wfl2026) as encapsulated in T — keeps the boundary clean and the T domain decoupled. 

### Appendix: Engineers [POV](https://www.merriam-webster.com/dictionary/POV) aka The two axes

Engineers usually cut this space differently, by scope and by persistence:

|            | Business scope | Technology scope |
|:---:|---|---|
|            | **Macro** | **Micro** |
| **Durable** | BPMN/BPEL engine, persisted process state (Camunda, legacy BPEL) | Temporal, DBOS, Azure Durable Functions |
| **Standard** | Paper/manual process, or BPMN diagram with no persistence guarantee | Plain function call chain, no crash recovery |

This is a useful [POV](https://www.merriam-webster.com/dictionary/POV) for choosing tools. It is not a useful cut for deciding ownership, because it says nothing about who is accountable for the result — which is the question the [three-way split](#three-way-split) above answers.
