# Handlers Design Pattern

## Purpose
Handlers abstract complex business logic away from components and hooks, providing clean, testable interfaces for core functionality.

## Handler Classes

### 1. ChatHandler
```typescript
class ChatHandler {
  constructor(private storageHandler: StorageHandler) {}
  
  async sendMessage(content: string, attachments?: File[]): Promise<Message>
  async generateResponse(userMessage: Message): Promise<AsyncGenerator<string>>
  async loadConversation(conversationId: string): Promise<Message[]>
  async createNewConversation(): Promise<Conversation>
  async deleteConversation(conversationId: string): Promise<void>
}
```

### 2. FileHandler
```typescript
class FileHandler {
  validateFile(file: File): { valid: boolean; error?: string }
  async processFile(file: File): Promise<ProcessedFile>
  async extractFileContent(file: File): Promise<string>
  generateFilePreview(file: File): string
  formatFileSize(bytes: number): string
}
```

### 3. StreamHandler
```typescript
class StreamHandler {
  async* streamText(text: string, speed: number = 50): AsyncGenerator<string>
  async* streamResponse(responseGenerator: AsyncGenerator<string>): AsyncGenerator<string>
  calculateStreamDelay(textLength: number): number
}
```

### 4. StorageHandler
```typescript
class StorageHandler {
  async saveMessage(message: Message): Promise<void>
  async saveConversation(conversation: Conversation): Promise<void>
  async getMessages(conversationId: string): Promise<Message[]>
  async getConversations(): Promise<Conversation[]>
  async saveAttachment(attachment: File, messageId: string): Promise<void>
  async clearAllData(): Promise<void>
}
```

## Usage Example
```typescript
// In a React component or hook
const chatHandler = new ChatHandler(storageHandler);

const handleSendMessage = async (content: string) => {
  // Handler abstracts all the complexity
  const message = await chatHandler.sendMessage(content);
  
  // Stream the response
  for await (const chunk of chatHandler.generateResponse(message)) {
    updateUI(chunk);
  }
};
```

## Benefits
1. **Separation of Concerns**: Business logic separated from UI
2. **Testability**: Easy to unit test handlers in isolation
3. **Reusability**: Handlers can be used across components
4. **Type Safety**: Strong typing for all operations
5. **Dependency Injection**: Easy to mock for testing