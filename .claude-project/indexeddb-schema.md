# IndexedDB Schema Design

## Database: chatgpt-poc-db

### Object Stores

#### 1. conversations
```typescript
interface Conversation {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  messageCount: number;
}
```

#### 2. messages
```typescript
interface Message {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  attachments?: Attachment[];
}
```

#### 3. attachments
```typescript
interface Attachment {
  id: string;
  messageId: string;
  conversationId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: Date;
  content?: ArrayBuffer; // Store file content for offline access
}
```

## Key Features

1. **Conversation Management**
   - Create new conversations
   - List all conversations
   - Delete old conversations
   - Auto-title based on first message

2. **Message Persistence**
   - Store all messages with conversation context
   - Retrieve messages by conversation
   - Support for file attachments

3. **File Storage**
   - Store uploaded PDFs in IndexedDB
   - Associate files with specific messages
   - Maintain file metadata

## Usage Example
```typescript
// Save conversation
await db.conversations.add({
  id: generateId(),
  title: 'New Chat',
  createdAt: new Date(),
  updatedAt: new Date(),
  messageCount: 0
});

// Save message with attachment
await db.messages.add({
  id: generateId(),
  conversationId: currentConversationId,
  role: 'user',
  content: 'What does this document say?',
  timestamp: new Date(),
  attachments: [{
    id: generateId(),
    fileName: 'document.pdf',
    fileType: 'application/pdf',
    fileSize: 1024000,
    uploadedAt: new Date()
  }]
});
```