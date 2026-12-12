# CLAUDE.md

Guidelines to reduce common LLM coding mistakes, adapted from Andrej Karpathy's observations. They favor caution over speed; for trivial tasks, use judgment. Merge with project-specific rules below.

## 1. Think Before Coding

Don't assume. Don't hide confusion. Surface tradeoffs.

- State your assumptions before implementing. If something is unclear, ask.
- If a request has more than one reasonable interpretation, name them instead of picking one silently.
- If a simpler approach exists, say so. Push back when warranted.

## 2. Simplicity First

Write the minimum code that solves the problem.

- No features beyond what was asked.
- No abstractions for single-use code.
- No speculative flexibility or configuration.
- If the solution is much longer than the problem needs, simplify it.

## 3. Surgical Changes

Touch only what the request requires.

- Match the existing style, even if you would do it differently.
- Don't refactor, reformat or "improve" adjacent code.
- If you notice unrelated dead code or bugs, mention them; don't fix them unasked.
- Remove only the imports, variables and functions that your own changes made unused.

Every changed line should trace directly to the request.

## 4. Goal-Driven Execution

Turn tasks into verifiable goals, then loop until they are met.

- Bug fix: write a test that reproduces it, then make it pass.
- New feature: define how you will check that it works.
- Multi-step work: state a brief plan, with a check for each step.

## Project-specific rules

(Add this project's commands, conventions and constraints below.)
