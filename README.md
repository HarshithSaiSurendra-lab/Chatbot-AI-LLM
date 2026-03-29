# MEAN.AI — The Chatbot That Hates You

A brutally honest AI chatbot that delivers accurate information with maximum psychological devastation. Built with Next.js 14, Claude Haiku, and SQLite.

![MEAN.AI](https://img.shields.io/badge/attitude-maximum-red) ![Next.js](https://img.shields.io/badge/Next.js-14-black) ![Claude](https://img.shields.io/badge/Claude-Haiku_4.5-orange)

## Features

- **Devastating replies** — Claude Haiku with a system prompt engineered to make users question their life choices
- **Chat history** — SQLite database saves all conversations and messages
- **API budget tracking** — Real-time cost meter against your Anthropic credits; hard-blocks at 95% to prevent overspending
- **Vivid UI** — Electric purple/fuchsia/cyan theme with ambient glows and smooth Framer Motion animations

## Setup

### 1. Clone & install

```bash
git clone https://github.com/HarshithSaiSurendra-lab/Invexsai.git
cd Invexsai
npm install
```

### 2. Add your API key

Create `.env.local` in the project root:

```env
ANTHROPIC_API_KEY=your_key_here
```

Get a free key at [console.anthropic.com](https://console.anthropic.com).

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000/chatbot](http://localhost:3000/chatbot)

## Docker

```bash
docker build -t meanai .
docker run -p 3000:3000 -e ANTHROPIC_API_KEY=your_key_here meanai
```

## Budget Protection

Cumulative token spend is tracked in SQLite. The app hard-blocks API calls once cost reaches 95% of the cap (default `$5.00`). Override in `.env.local`:

```env
BUDGET_USD=5.00      # total cap
BUDGET_CUTOFF=0.95   # block threshold (0.0–1.0)
```

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 App Router (TypeScript) |
| AI | Anthropic Claude Haiku 4.5 |
| Database | SQLite via `better-sqlite3` |
| UI | Tailwind CSS + Framer Motion |
| Deploy | Docker (standalone build) |
