# Common Commands

## Setup
```bash
pnpm create vite@latest chatgpt-poc --template react-ts
cd chatgpt-poc
pnpm install
```

## Development
```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm preview      # Preview production build
```

## Shadcn UI Setup
```bash
pnpm add -D tailwindcss postcss autoprefixer
pnpm dlx tailwindcss init -p
pnpm dlx shadcn-ui@latest init
pnpm dlx shadcn-ui@latest add button card input scroll-area
```

## Dependencies to Install
```bash
# Core dependencies
pnpm add lucide-react
pnpm add clsx tailwind-merge
pnpm add @radix-ui/react-slot

# Router
pnpm add react-router-dom

# File handling
pnpm add react-dropzone

# IndexedDB wrapper
pnpm add idb

# Types
pnpm add -D @types/react @types/react-dom
```