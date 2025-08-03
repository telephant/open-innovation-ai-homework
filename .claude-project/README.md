# ChatGPT POC Project Tracker

## Project Overview
Building a ChatGPT-style web application proof of concept with React, TypeScript, and Vite.

## Tech Stack
- **Build Tool**: Vite with SWC
- **Framework**: React 18 + TypeScript
- **Package Manager**: pnpm
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Project Structure
```
chatgpt-poc/
├── src/
│   ├── components/
│   │   ├── base/        # Reusable base components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── ScrollArea.tsx
│   │   │   └── Avatar.tsx
│   │   ├── chat/
│   │   │   ├── ChatContainer.tsx
│   │   │   ├── MessageList.tsx
│   │   │   ├── ChatMessage.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   └── TypingIndicator.tsx
│   │   ├── upload/
│   │   │   ├── FileUpload.tsx
│   │   │   └── FilePreview.tsx
│   │   ├── layout/
│   │   │   ├── RootLayout.tsx
│   │   │   └── Header.tsx
│   │   └── ui/          # shadcn components
│   ├── pages/
│   │   ├── ChatPage.tsx
│   │   ├── HomePage.tsxwe
│   │   └── NotFound.tsx
│   ├── router/
│   │   └── index.tsx    # Router configuration
│   ├── handlers/
│   │   ├── ChatHandler.ts      # Chat operations handler
│   │   ├── FileHandler.ts      # File upload/processing
│   │   ├── StreamHandler.ts    # Stream response handler
│   │   └── StorageHandler.ts   # IndexedDB operations
│   ├── hooks/
│   │   ├── useChat.ts
│   │   ├── useAutoScroll.ts
│   │   └── useStreamingText.ts
│   ├── lib/
│   │   ├── utils.ts     # cn() helper, utilities
│   │   └── db.ts       # IndexedDB wrapper
│   ├── mock/
│   │   ├── ai.ts        # Mock AI service
│   │   ├── responses.ts # Response templates
│   │   └── delay.ts     # Streaming simulation helpers
│   ├── types/
│   │   └── chat.ts
│   ├── App.tsx
│   └── main.tsx
├── components.json      # shadcn config
└── package.json
```

## Key Requirements
1. Chat UI with streaming responses
2. PDF file upload support
3. Conversation context/history
4. Auto-scroll behavior
5. Clean, polished UI

## Timeline
- Started: 2025-07-31
- Deadline: 4 days from start

## Progress Tracking
See todo-status.md for current progress.