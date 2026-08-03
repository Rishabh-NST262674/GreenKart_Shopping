# Claude Usage for GreenKart_Shopping

## Purpose
This document explains how Claude-style agent guidance is used in the GreenKart_Shopping repository and how it should stay aligned with the current Playwright test framework.

## Agent guidance
The repository includes Playwright-focused agent definitions under .github/agents:

- playwright-test-generator.agent.md
- playwright-test-healer.agent.md
- playwright-test-planner.agent.md

These files guide the assistant for:

- test planning
- automated test generation
- debugging and fixing Playwright tests

## What the agent guidance is used for
It is used for repository-level automation tasks such as:

- planning Playwright test coverage
- generating or updating specs in the existing framework pattern
- debugging failures and suggesting fixes
- keeping the hybrid POM + Excel-driven structure consistent

## Current project context
The Playwright suite in this repository is organized around:

- Playwright config in playwright.config.ts
- Page objects in src/pageObjects/
- Custom fixtures in src/fixtures/custom-fixtures.ts
- Excel-backed data loading in src/helpers/data-provider.ts
- Specs in src/specs/, grouped by smoke-tests, functional-tests, regression-tests, and e2e-tests

When working on tests, keep the structure consistent with this pattern and prefer reusable page-object and data-driven approaches.

## Verification guidance
When adding or updating tests, include concise verification logs for important steps so terminal runs clearly show what passed. This is especially useful for debugging promo-code, checkout, and regression scenarios.

## Notes
If you want to add or update Claude-driven automation or documentation workflows, edit the relevant .github/agents/*.agent.md file and keep the repo guidance docs in sync.
