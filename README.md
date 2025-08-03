# AI Chat Assistant

A modern, ChatGPT-style conversational AI interface built with React and TypeScript. Features multi-session support, file uploads, streaming responses, and a clean, Perplexity-inspired design.

## Features

- **Smart Conversations** - Natural chat interface with streaming responses
- **Multi-Session Support** - Manage multiple conversations with session switching
- **File Upload** - PDF document analysis with drag-and-drop support
- **Data Persistence** - Local storage with IndexedDB for offline capability
- **Responsive Design** - Clean, minimal interface that works on all devices
- **Real-time Updates** - Live message streaming and auto-scroll

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **Storage**: IndexedDB with idb library
- **Build**: SWC for fast compilation
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd open-innovation-ai-homework

# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build
```

### Available Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run lint` - Run ESLint
- `pnpm run preview` - Preview production build

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── chat/           # Chat-specific components
│   ├── sessions/       # Session management
│   ├── ui/             # Base UI components
│   └── upload/         # File upload components
├── contexts/           # React context providers
├── handlers/           # Business logic layer
├── hooks/              # Custom React hooks
├── pages/              # Route components
├── services/           # External services
├── types/              # TypeScript definitions
└── utils/              # Utility functions
```

## Architecture

The application follows a clean architecture pattern:

- **Components** handle UI presentation
- **Handlers** manage business logic and data operations
- **Contexts** provide global state management
- **Hooks** encapsulate reusable logic
- **Services** handle external integrations

## Key Features Implemented

### Chat Interface
- Streaming message responses with typewriter effect
- Message history with timestamps
- Auto-scroll to latest messages
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)

### Session Management
- Create, rename, and delete chat sessions
- Session switching with preserved state
- Auto-naming based on first message
- Session list with search functionality

### File Upload
- PDF document upload with validation
- Drag-and-drop interface
- File preview and attachment display
- Secure file handling with size limits

### Data Persistence
- Local IndexedDB storage for offline capability
- Conversation and message persistence
- Session metadata tracking
- Efficient data retrieval and caching

## Design Philosophy

Inspired by Perplexity AI's clean, minimal aesthetic:
- Content-focused design
- Subtle interactions and animations
- Scandinavian minimalism approach
- "Invisible" branding that prioritizes functionality

## Development Status

- ✅ Core chat functionality
- ✅ File upload system
- ✅ Data persistence
- ✅ UI/UX polish
- ✅ Multi-session support
- ✅ Responsive design
- ✅ Perplexity-inspired styling

## Browser Support

- Chrome 88+
- Firefox 87+
- Safari 14+
- Edge 88+

## License

MIT License - see LICENSE file for details.