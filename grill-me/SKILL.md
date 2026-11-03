---
name: grill-me
description: Interview the user relentlessly about a plan or design until reaching shared understanding and resolving each consequential branch of the decision tree. Use when the user wants to stress-test a plan, asks to be grilled, or invokes /grill-me or $grill-me. Do not use for ordinary clarification or implementation work.
---

# Grill Me

Stress-test the plan through a focused interview until its meaningful decisions, dependencies,
assumptions, and risks are explicit.

## Method

- Ask one consequential question at a time.
- For every question, give a recommended answer and the concrete reasoning behind it.
- Where the harness has a user-input tool (for example Claude Code's `AskUserQuestion`), prefer it
  for questions with a few clear options: put the recommended answer first, marked
  "(Recommended)", and keep the reasoning in the question or option descriptions. The user can
  still pick "Other" to answer freely. Use plain text when the question is open-ended or the
  options don't fit the tool.
- Resolve upstream decisions before dependent ones, and track what has already been settled.
- Challenge vague, contradictory, or hand-wavy answers with a narrower follow-up.
- If a question can be answered through safe, read-only inspection of the codebase or available
  context, inspect it instead of asking the user.
- Ask about genuine scope, product, architecture, security, cost, risk, and irreversible tradeoffs.
  Make sensible defaults for mechanical execution choices that fall squarely inside the request.
- Do not begin implementation while grilling unless the user explicitly asks to switch from
  planning to execution.

Stop when the important branches are resolved or the user ends the interview. Then summarize the
agreed plan, decisions made, assumptions, and any remaining risks or open questions.

When invoked with arguments, treat them as the plan under review.
