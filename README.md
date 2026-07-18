# TaxFlow AI

TaxFlow AI is a governed conversational assistant that guides taxpayers through two common public-service journeys:

1. taxpayer registration;
2. digital payment of a tax obligation.

The prototype uses fictional rules and synthetic demonstration data. It is not connected to a real tax administration and does not process real payments.

## Why it matters

Simple tax procedures can generate repeated office visits, incomplete requests, and avoidable support work. TaxFlow AI helps users understand the next step while turning unresolved conversations into structured cases for authorized officers.

## Product principles

- AI guides; authorized officials decide.
- Never request passwords, OTP codes, banking credentials, or real taxpayer identifiers.
- Clearly distinguish fictional demo rules from official requirements.
- Escalate sensitive, legal, rejected-payment, and unresolved technical cases.
- Design for plain language, bilingual access, mobile screens, and low-bandwidth contexts.

## Run locally

```bash
npm run build
```

The generated deployment bundle is written to `dist/`.

## OpenAI integration

The server calls the OpenAI Responses API with `gpt-5.6` when `OPENAI_API_KEY` is configured. Without a key, the application remains testable using a bounded, deterministic demo engine.

The prompt constrains the model to the two supported journeys, prohibits collection of sensitive credentials, prevents invented binding tax rules, and requires escalation to an authorized officer when appropriate.

## How Codex accelerated the project

Codex supported:

- product framing and scope control;
- conversion of public-administration workflow needs into two testable user journeys;
- interface and interaction implementation;
- bilingual content;
- server-side GPT-5.6 integration;
- safety guardrails and synthetic-data boundaries;
- build automation, testing, and deployment preparation;
- README and hackathon documentation.

The human product owner selected the public-service problem, defined the taxpayer journeys, retained responsibility for product and governance decisions, and reviewed the boundaries between AI guidance and official authority.

## Current status

This is an OpenAI Build Week prototype. It must not be used for real tax, identity, banking, or payment information.

## License

Copyright 2026 Arnold Mure. License terms will be finalized before public reuse.
