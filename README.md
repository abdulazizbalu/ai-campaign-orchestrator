<div align="center">

# AI Campaign Orchestrator

![AI](https://img.shields.io/badge/AI-Orchestration-111827?style=for-the-badge)
![Strategy](https://img.shields.io/badge/Campaign-Planning-0ea5e9?style=for-the-badge)
![CI](https://img.shields.io/github/actions/workflow/status/abdulazizbalu/ai-campaign-orchestrator/ci.yml?style=for-the-badge&label=CI)

From business goal to multi-channel execution system.

</div>

Complexity: **Level 5**

AI Campaign Orchestrator converts a business goal into a multi-channel campaign plan with audience, offer, execution tasks, prompt packs, review gates, risk notes, roadmap milestones, provider mode, local campaign library, and exportable briefs.

![Preview](./assets/preview.svg)

## Demo

Open `public/index.html` to see the campaign engine as a product interface.

## Live Demo

`https://abdulazizbalu.github.io/ai-campaign-orchestrator/`

## Product Features

- Interactive campaign brief form
- Local campaign library
- Mock/OpenAI/Anthropic provider mode
- Multi-channel task generation for YouTube, short-form, email, and Telegram
- AI-ready prompt pack
- Markdown and JSON export
- Risk register and review gates
- Tested campaign orchestration logic

## Case Study

**Problem:** creators and small businesses often have good offers, but their campaign execution is scattered across channels.

**Solution:** generate one coherent campaign system from a single business goal, then adapt the message per channel.

**Product decision:** the project keeps business logic in `src/orchestrator.js`, provider configuration in a testable layer, and the UI in `public/`, so the engine can later become a real API or SaaS feature.

## Why It Fits My Profile

- AI Specialist: creates prompt-ready tasks and review criteria
- Full-Stack Developer: orchestration logic can power a real SaaS dashboard
- Digital Media Strategist: campaign thinking across YouTube, short-form, email, and community

## Test

```bash
npm test
```
