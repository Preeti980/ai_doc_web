# NeuralDocs — AI Documentation Website

A full-stack AI documentation platform built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and the App Router.

## 🚀 Features

- **Landing page** with animated terminal, feature grid, and API highlights
- **Documentation section** with searchable sidebar navigation
- **Interactive Playground** — chat with AI models in real-time
- **API Reference** with request/response examples
- **Models catalog** with capability comparisons
- **Changelog** with timeline view
- **Responsive design** — works on all screen sizes
- **Dark theme** with custom green accent palette

## 📁 Project Structure

```
ai-docs/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Global styles + CSS variables
│   ├── api/
│   │   └── chat/route.ts   # Chat API endpoint
│   └── docs/
│       ├── layout.tsx      # Docs layout with sidebar
│       ├── page.tsx        # Docs home
│       ├── playground/     # AI playground
│       ├── api-reference/  # API reference
│       ├── models/         # Models catalog
│       └── changelog/      # Release notes
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── DocsSidebar.tsx
│   ├── HeroTerminal.tsx
│   ├── FeatureGrid.tsx
│   ├── QuickStart.tsx
│   └── ApiHighlight.tsx
├── lib/
│   ├── types.ts            # TypeScript types
│   └── client.ts           # API client utility
└── tailwind.config.ts
```

## 🛠 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Add your API key
echo "NEURAL_API_KEY=your_key_here" >> .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🔑 API Integration

The playground uses the API route at `app/api/chat/route.ts`. By default it runs in **demo mode** (simulated responses).

To connect to a real AI backend:
1. Set `NEURAL_API_KEY` in `.env.local`
2. Update the fetch URL in `app/api/chat/route.ts`
3. Uncomment the real API call code

## 🎨 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 | React framework + App Router |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Google Fonts | Syne + JetBrains Mono |

## 📝 License



MIT

# ai_doc_web