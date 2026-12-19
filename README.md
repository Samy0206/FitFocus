# FitFocus

A smart calorie companion web app. Track your meals and daily calorie intake, with AI-powered food analysis via the Google Gemini API.

## Features

- Log meals and keep an eye on your daily calorie budget
- AI-assisted food analysis powered by Google Gemini
- Charts and progress visualization with Recharts
- Data stored locally in the browser — no account needed

## Tech Stack

- React 19 + TypeScript
- Vite
- Google Gemini API (`@google/genai`)
- Recharts
- Lucide icons

## Getting Started

### Prerequisites

- Node.js
- A Google Gemini API key ([get one here](https://aistudio.google.com/apikey))

### Installation

```bash
git clone https://github.com/Samy0206/FitFocus.git
cd FitFocus
npm install
```

Create a `.env.local` file in the project root and add your Gemini API key:

```
GEMINI_API_KEY=your_api_key_here
```

### Run locally

```bash
npm run dev
```

The app runs at http://localhost:3000.

### Build

```bash
npm run build
npm run preview
```

## License

MIT — see [LICENSE](LICENSE).
