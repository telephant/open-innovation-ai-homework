import { openDB, type IDBPDatabase } from 'idb';
import type { Conversation, Message, Attachment } from '@/types';

const DB_NAME = 'chatgpt-poc-db';
const DB_VERSION = 1;

interface ChatDatabase {
  conversations: {
    key: string;
    value: Conversation;
  };
  messages: {
    key: string;
    value: Message;
    indexes: { 'by-conversation': string };
  };
  attachments: {
    key: string;
    value: Attachment;
    indexes: { 'by-message': string; 'by-conversation': string };
  };
}

let db: IDBPDatabase<ChatDatabase> | null = null;

export async function initDatabase(): Promise<IDBPDatabase<ChatDatabase>> {
  if (db) return db;

  db = await openDB<ChatDatabase>(DB_NAME, DB_VERSION, {
    upgrade(database) {
      // Create conversations store
      database.createObjectStore('conversations', {
        keyPath: 'id',
      });

      // Create messages store
      const messagesStore = database.createObjectStore('messages', {
        keyPath: 'id',
      });
      messagesStore.createIndex('by-conversation', 'conversationId');

      // Create attachments store
      const attachmentsStore = database.createObjectStore('attachments', {
        keyPath: 'id',
      });
      attachmentsStore.createIndex('by-message', 'messageId');
      attachmentsStore.createIndex('by-conversation', 'conversationId');
    },
  });

  return db;
}

export async function getDatabase(): Promise<IDBPDatabase<ChatDatabase>> {
  if (!db) {
    db = await initDatabase();
  }
  return db;
}