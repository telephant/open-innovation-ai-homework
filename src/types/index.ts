export interface Conversation {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  messageCount: number;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  attachments?: Attachment[];
}

export interface Attachment {
  id: string;
  messageId: string;
  conversationId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: Date;
  content?: ArrayBuffer;
}

export interface ProcessedFile {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  content: ArrayBuffer;
  preview?: string;
}