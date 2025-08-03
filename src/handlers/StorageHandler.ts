import { getDatabase } from '@/services/database';
import type { Conversation, Message, Attachment } from '@/types';

export class StorageHandler {
  async saveMessage(message: Message): Promise<void> {
    const db = await getDatabase();
    await db.put('messages', message);
  }

  async saveConversation(conversation: Conversation): Promise<void> {
    const db = await getDatabase();
    await db.put('conversations', conversation);
  }

  async getMessages(conversationId: string): Promise<Message[]> {
    const db = await getDatabase();
    return db.getAllFromIndex('messages', 'by-conversation', conversationId);
  }

  async getConversations(): Promise<Conversation[]> {
    const db = await getDatabase();
    return db.getAll('conversations');
  }

  async saveAttachment(attachment: Attachment, messageId: string): Promise<void> {
    const db = await getDatabase();
    const attachmentWithMessageId = { ...attachment, messageId };
    await db.put('attachments', attachmentWithMessageId);
  }

  async getAttachments(messageId: string): Promise<Attachment[]> {
    const db = await getDatabase();
    return db.getAllFromIndex('attachments', 'by-message', messageId);
  }

  async clearAllData(): Promise<void> {
    const db = await getDatabase();
    const tx = db.transaction(['conversations', 'messages', 'attachments'], 'readwrite');
    await Promise.all([
      tx.objectStore('conversations').clear(),
      tx.objectStore('messages').clear(),
      tx.objectStore('attachments').clear(),
    ]);
    await tx.done;
  }

  async deleteConversation(conversationId: string): Promise<void> {
    const db = await getDatabase();
    const tx = db.transaction(['conversations', 'messages', 'attachments'], 'readwrite');
    
    // Delete the conversation
    await tx.objectStore('conversations').delete(conversationId);
    
    // Delete all messages in the conversation
    const messages = await tx.objectStore('messages').index('by-conversation').getAllKeys(conversationId);
    await Promise.all(messages.map(key => tx.objectStore('messages').delete(key)));
    
    // Delete all attachments in the conversation
    const attachments = await tx.objectStore('attachments').index('by-conversation').getAllKeys(conversationId);
    await Promise.all(attachments.map(key => tx.objectStore('attachments').delete(key)));
    
    await tx.done;
  }
}