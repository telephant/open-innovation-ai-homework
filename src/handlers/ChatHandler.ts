import { StorageHandler } from './StorageHandler';
import type { Message, Conversation, Attachment } from '@/types';

export class ChatHandler {
  private storageHandler: StorageHandler;

  constructor(storageHandler: StorageHandler) {
    this.storageHandler = storageHandler;
  }

  async sendMessage(content: string, attachments?: File[], conversationId?: string): Promise<Message> {
    const messageId = this.generateId();
    const sessionId = conversationId || 'default';

    // Process attachments
    const processedAttachments: Attachment[] = [];
    if (attachments) {
      for (const file of attachments) {
        const attachment: Attachment = {
          id: this.generateId(),
          messageId,
          conversationId: sessionId,
          fileName: file.name,
          fileType: file.type,
          fileSize: file.size,
          uploadedAt: new Date(),
          content: await file.arrayBuffer(),
        };
        processedAttachments.push(attachment);
        await this.storageHandler.saveAttachment(attachment, messageId);
      }
    }

    const message: Message = {
      id: messageId,
      conversationId: sessionId,
      role: 'user',
      content,
      timestamp: new Date(),
      attachments: processedAttachments,
    };

    await this.storageHandler.saveMessage(message);
    await this.updateConversationMetadata(sessionId);
    return message;
  }

  async* generateResponse(userMessage: Message): AsyncGenerator<string> {
    const response = this.createMockResponse(userMessage.content, userMessage.attachments);
    const words = response.split(' ');
    
    for (let i = 0; i < words.length; i++) {
      const chunk = words.slice(0, i + 1).join(' ');
      yield chunk;
      // Simulate typing delay
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    // Save the complete response as a message
    const responseMessage: Message = {
      id: this.generateId(),
      conversationId: userMessage.conversationId,
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };

    await this.storageHandler.saveMessage(responseMessage);
    await this.updateConversationMetadata(userMessage.conversationId);
  }

  async loadConversation(conversationId: string): Promise<Message[]> {
    return this.storageHandler.getMessages(conversationId);
  }

  async createNewConversation(): Promise<Conversation> {
    const conversation: Conversation = {
      id: this.generateId(),
      title: 'New Chat',
      createdAt: new Date(),
      updatedAt: new Date(),
      messageCount: 0,
    };

    await this.storageHandler.saveConversation(conversation);
    return conversation;
  }

  async deleteConversation(conversationId: string): Promise<void> {
    return this.storageHandler.deleteConversation(conversationId);
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  private async updateConversationMetadata(conversationId: string): Promise<void> {
    try {
      const conversations = await this.storageHandler.getConversations();
      const conversation = conversations.find(c => c.id === conversationId);
      
      if (conversation) {
        const messages = await this.storageHandler.getMessages(conversationId);
        const updatedConversation: Conversation = {
          ...conversation,
          messageCount: messages.length,
          updatedAt: new Date(),
        };
        
        await this.storageHandler.saveConversation(updatedConversation);
      }
    } catch (error) {
      console.error('Failed to update conversation metadata:', error);
    }
  }

  private createMockResponse(userMessage: string, attachments?: Attachment[]): string {
    const responses = [
      "I understand you're asking about that. Let me help you with a detailed explanation.",
      "That's an interesting question! Here's what I think about it.",
      "Based on what you've shared, I can provide some insights.",
      "Great question! Let me break this down for you.",
      "I'd be happy to help you with that. Here's my perspective.",
    ];

    let response = responses[Math.floor(Math.random() * responses.length)];
    
    if (attachments && attachments.length > 0) {
      response += ` I can see you've uploaded ${attachments.length} file${attachments.length > 1 ? 's' : ''}. `;
      response += "I'll analyze the content and provide relevant information based on what I find.";
    }
    
    if (userMessage.toLowerCase().includes('hello') || userMessage.toLowerCase().includes('hi')) {
      response = "Hello! How can I assist you today? Feel free to ask me anything or upload a document for analysis.";
    }
    
    return response;
  }
}