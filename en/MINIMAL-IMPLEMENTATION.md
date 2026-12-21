# Minimal implementation and resource use

[Reading guide](https://htmlpreview.github.io/?https://raw.githubusercontent.com/AI-4x4/book-concept-publication/main/en/index.html) · [Русский](../ru/MINIMAL-IMPLEMENTATION.md)

Albert Toma · December 17, 2026

A practical explanation accompanying the public working edition. These are recommendations for organizing work, not a report of a complete general-purpose software system or measured improvement. No independent peer review has been conducted.

The Book is a coherent, evolving model of the essence of its subject. A written edition expresses that model and may contain omissions and errors. The Atlas helps locate projections and their relationships. A small project can start with a concise record and simple navigation; more documents do not by themselves improve the model.

## What simplification should preserve

| Function | A sufficient starting form |
| --- | --- |
| Canon | Intent, essential requirements, constraints, current decisions, and how they may be changed. |
| Grounds | Sources of material claims, conditions of applicability, and distinctions between fact, assumption, and the unknown. Originals remain separate from summaries. |
| Acceptance | The observable outcome needed by the recipient and a way to distinguish it from a superficially similar failure. |
| Error prevention | Check the interpretation of the original task and ask: what incorrect result could still pass this check? |
| Monitoring | Observe material changes, discrepancies, and failures, with an identified way to respond. |

These functions may share documents, tools, and an executor. Each does not require a separate agent, service, database, or report form. Investigate unknowns when necessary; a research function also need not be a separate service.

A one-off deliverable may end at acceptance. If an agent continues changing an operational project, preserve observation of its essential properties: initial acceptance does not establish every future state. The observation mechanism may take different names and forms, provided relevant changes are detected and someone is responsible for responding.

## What ordinary code can do

Fixed operations such as comparing versions and hashes, validating schemas, reading measurements, calculating data age, and detecting changes are reasonable candidates for code. Use a model when the work requires understanding meaning, investigating unknowns, or choosing between substantive alternatives.

A structural check does not establish meaning. A matching hash establishes unchanged bytes, not a correct source; HTTP 200 establishes a server response, not a useful outcome for a person.

## Reducing context

- Keep the persistent entry short: goal, scope, current constraints, and references to relevant grounds.
- Retrieve the sections and experience needed for the task. Keep full sources and history separately accessible.
- Return selected fields, matches, and discrepancies from tools; mark truncation and retain access to the complete result.
- Repeat a read or check when a relevant source, condition, or freshness period changes. For a critical external action, check actual state immediately before acting.
- When compressing, preserve negations, numbers, exceptions, alternatives, reasons for choices, and unknown outcomes. Establish an uncertain effect before repeating an action.

Choose a lighter model for a bounded task after checking quality on relevant examples. The price of a single request is insufficient: retries, delay, error cost, and maintenance also matter. Do not weaken acceptance to accommodate a cheaper model.

## Example: changing a data source

The goal is to obtain data from a new source. A running process does not establish that the switch succeeded: it may still display an old snapshot. The check must establish the origin and freshness of the received data. A saved old snapshot is a counterexample: the check must distinguish it from the new result. Continuing observation detects loss of connectivity or stale data and routes the finding to the responsible executor.

## Evaluating an optimization

Compare similar tasks under the same requirements: input context, model calls and retries, time to an accepted outcome, cost, and errors. A configuration change or shorter text does not establish savings for the whole job. Until that comparison, the benefit remains a hypothesis.

Sources in the published edition: [concept](BOOK-CONCEPT.md), [full edition](BOOK.md), [fillable outline](TEMPLATE.md), [evidence and limits](EVIDENCE.md). The [capability map](../ru/CAPABILITIES.md) is available in Russian.
