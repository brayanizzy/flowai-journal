# FlowAI Journal - Frontend

A modern trading journal frontend built with Next.js 14, React, and TypeScript.

## Features

- 📊 Dashboard with trading statistics
- 📝 Trade management and tracking
- 📈 Analytics and performance visualization
- 🔐 User authentication
- 📱 Responsive design with Tailwind CSS
- 🎯 Real-time updates

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **UI Components**: Lucide React
- **Charts**: Recharts
- **State Management**: Zustand
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env.local
```

3. Update `.env.local` with your API endpoint and NextAuth secret.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   ├── trades/
│   │   └── analytics/
│   ├── layout.tsx
│   ├── globals.css
│   └── providers.tsx
├── components/
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   ├── Card.tsx
│   ├── StatCard.tsx
│   ├── TradeForm.tsx
│   └── TradeTable.tsx
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Available Routes

- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Dashboard
- `/trades` - Trade management
- `/analytics` - Analytics and charts
- `/settings` - User settings (coming soon)

## Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
```

## License

MIT
