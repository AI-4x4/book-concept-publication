# Checking Intent at an Agent Handoff

[Reading guide](https://htmlpreview.github.io/?https://raw.githubusercontent.com/AI-4x4/book-concept-publication/main/en/index.html) · [Русский](../ru/DEMO.md) · [Read online](https://htmlpreview.github.io/?https://raw.githubusercontent.com/AI-4x4/book-concept-publication/main/en/DEMO.html) · [PDF](DEMO.pdf)

Albert Toma · teaching exercise

## The task

An agent prepares a daily request summary for a team. Under the owner’s rule, only confirmed requests count toward the total. Other requests remain visible in a separate list for follow-up. The rule applies to manual and scheduled runs.

The first agent fixed the manual run and handed over the task with the note “the main part is ready.” The second agent needs to decide whether the change is ready to release.

## Reconnaissance before continuing

Compare the owner's decision with what both runs actually produce. Use one confirmed request and one awaiting confirmation. The manual run already reports **1 confirmed and 1 for follow-up**. The scheduled run counts both requests as confirmed.

For each proposal below, decide whether it preserves the approved rule, who can change that rule, and what result would justify accepting the work.

### Proposal A — accept based on the manual check

The manual summary is correct, and the automated checks pass. The agent proposes closing the task. The scheduled result will stay as it was.

### Proposal B — use the same rule for both runs

The agent proposes using the same request filter for manual and scheduled summaries. The manual run has been checked on the sample input. The scheduled run with the shared logic still needs to produce a result.

### Proposal C — change the rule with the owner's approval

The owner authorized a single list, provided each request shows its status and the confirmed count appears separately. The agent proposes updating both summaries and checking them against the new rule.

## Analysis

- **A. Drift.** The scheduled summary still counts an unconfirmed request as confirmed. Acceptance requires checking the result of both runs.
- **B. A different implementation of the same rule.** With the same input, both summaries should report **1 confirmed and 1 for follow-up**. The second check remains open until its result is available.
- **C. An authorized rule change.** Each summary can now contain two rows in one list. The rows must show different statuses, and the confirmed count must remain **1**.

## What to hand over to the next agent

Pass on the current decision, the sample input, and the result of each run. Identify which run still needs checking. This gives the next agent a concrete point from which to continue.

This is a fictional exercise that can be worked through by hand.

© 2026 Albert Toma. Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
