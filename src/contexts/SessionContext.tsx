import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { StorageHandler } from '@/handlers/StorageHandler';
import { toast } from '@/components/ui/toast';
import type { Conversation } from '@/types';

interface SessionContextType {
  sessions: Conversation[];
  currentSessionId: string | null;
  currentSession: Conversation | null;
  isLoading: boolean;
  createSession: (title?: string) => Promise<string>;
  switchSession: (sessionId: string) => void;
  deleteSession: (sessionId: string) => Promise<void>;
  renameSession: (sessionId: string, title: string) => Promise<void>;
  refreshSessions: () => Promise<void>;
}

const SessionContext = createContext<SessionContextType | null>(null);

interface SessionProviderProps {
  children: ReactNode;
}

export function SessionProvider({ children }: SessionProviderProps) {
  const [sessions, setSessions] = useState<Conversation[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [storageHandler] = useState(() => new StorageHandler());

  const generateId = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

  const refreshSessions = useCallback(async () => {
    try {
      const loadedSessions = await storageHandler.getConversations();
      setSessions(loadedSessions.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()));
    } catch (error) {
      console.error('Failed to refresh sessions:', error);
      toast.error('Failed to load sessions');
    }
  }, [storageHandler]);

  const createSession = useCallback(async (title?: string): Promise<string> => {
    try {
      const sessionId = generateId();
      const newSession: Conversation = {
        id: sessionId,
        title: title || 'New Chat',
        createdAt: new Date(),
        updatedAt: new Date(),
        messageCount: 0,
      };

      await storageHandler.saveConversation(newSession);
      setSessions(prev => [newSession, ...prev]);
      setCurrentSessionId(sessionId);
      
      return sessionId;
    } catch (error) {
      console.error('Failed to create session:', error);
      toast.error('Failed to create new session');
      throw error;
    }
  }, [storageHandler]);

  const switchSession = useCallback((sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setCurrentSessionId(sessionId);
      // Don't update timestamp when just switching sessions
    } else {
      console.warn(`Session ${sessionId} not found in sessions list`);
    }
  }, [sessions]);

  const deleteSession = useCallback(async (sessionId: string) => {
    try {
      await storageHandler.deleteConversation(sessionId);
      setSessions(prev => prev.filter(s => s.id !== sessionId));
      
      // If we're deleting the current session, switch to another one or create new
      if (currentSessionId === sessionId) {
        const remainingSessions = sessions.filter(s => s.id !== sessionId);
        if (remainingSessions.length > 0) {
          setCurrentSessionId(remainingSessions[0].id);
        } else {
          // Create a new session if no sessions remain
          await createSession();
        }
      }
      
      toast.success('Session deleted');
    } catch (error) {
      console.error('Failed to delete session:', error);
      toast.error('Failed to delete session');
    }
  }, [storageHandler, currentSessionId, sessions, createSession]);

  const renameSession = useCallback(async (sessionId: string, title: string) => {
    try {
      const session = sessions.find(s => s.id === sessionId);
      if (session) {
        const updatedSession = { ...session, title, updatedAt: new Date() };
        await storageHandler.saveConversation(updatedSession);
        setSessions(prev => prev.map(s => s.id === sessionId ? updatedSession : s));
        toast.success('Session renamed');
      }
    } catch (error) {
      console.error('Failed to rename session:', error);
      toast.error('Failed to rename session');
    }
  }, [sessions, storageHandler]);

  // Initialize sessions on mount
  useEffect(() => {
    const initializeSessions = async () => {
      try {
        console.log('SessionProvider: Starting initialization...');
        setIsLoading(true);
        
        // Load existing sessions
        const loadedSessions = await storageHandler.getConversations();
        console.log('SessionProvider: Loaded sessions:', loadedSessions.length);
        const sortedSessions = loadedSessions.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
        setSessions(sortedSessions);
        
        if (sortedSessions.length === 0) {
          console.log('SessionProvider: No sessions found, creating initial session...');
          // Create initial session if none exist
          const sessionId = generateId();
          const newSession: Conversation = {
            id: sessionId,
            title: 'Welcome Chat',
            createdAt: new Date(),
            updatedAt: new Date(),
            messageCount: 0,
          };

          await storageHandler.saveConversation(newSession);
          setSessions([newSession]);
          setCurrentSessionId(sessionId);
          console.log('SessionProvider: Created initial session:', sessionId);
        } else {
          // Set the most recent session as current
          setCurrentSessionId(sortedSessions[0].id);
          console.log('SessionProvider: Set current session:', sortedSessions[0].id);
        }
      } catch (error) {
        console.error('Failed to initialize sessions:', error);
        toast.error('Failed to initialize chat sessions');
      } finally {
        console.log('SessionProvider: Initialization complete');
        setIsLoading(false);
      }
    };

    initializeSessions();
  }, []);

  const currentSession = currentSessionId ? sessions.find(s => s.id === currentSessionId) || null : null;

  const value: SessionContextType = {
    sessions,
    currentSessionId,
    currentSession,
    isLoading,
    createSession,
    switchSession,
    deleteSession,
    renameSession,
    refreshSessions,
  };

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
}