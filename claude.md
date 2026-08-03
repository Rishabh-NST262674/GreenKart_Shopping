# Claude Usage for GreenKart_Shopping

## Purpose
This document explains how Claude is referenced in the GreenKart_Shopping repository and how the project uses Claude-based agent configuration.

## Agent model
The project uses the Claude model configured in the repository agent files under .github/agents:

- Claude Sonnet 4.6

These files define how the assistant should behave for:

- test planning
- automated test generation
- debugging and healing Playwright tests

## What Claude is used for
Claude is used for repository-level agent guidance and automation tasks such as:

- planning Playwright test coverage
- generating or updating specs from the existing framework pattern
- debugging failures and suggesting fixes
- helping maintain the hybrid POM + Excel-driven structure

## Current project context
The Playwright suite in this repository is organized around:

- Playwright config in playwright.config.ts
- Page objects in src/pageObjects/
- Custom fixtures in src/fixtures/custom-fixtures.ts
- Excel-backed data loading in src/helpers/data-provider.ts
- Specs in src/specs/

When working on tests, keep the structure consistent with this pattern and prefer reusable page-object and data-driven approaches.

## Verification guidance
When adding or updating tests, include concise verification logs for important steps so terminal runs clearly show what passed. This is especially useful for debugging promo-code, checkout, and regression scenarios.

## Notes
If you want to add Claude-driven automation or documentation workflows, update the relevant .github/agents/*.agent.md file.
