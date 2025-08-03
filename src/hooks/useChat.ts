import { useState, useCallback, useEffect, useMemo } from 'react';
import { ChatHandler } from '@/handlers/ChatHandler';
import { StorageHandler } from '@/handlers/StorageHandler';
import { useSession } from '@/contexts/SessionContext';
import { toast } from '@/components/ui/toast';
import type { Message } from '@/types';

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { currentSessionId, currentSession, renameSession } = useSession();

  const chatHandler = useMemo(() => {
    const storageHandler = new StorageHandler();
    return new ChatHandler(storageHandler);
  }, []);

  // Load messages when session changes
  useEffect(() => {
    const loadMessages = async () => {
      if (!currentSessionId) return;
      
      try {
        setIsLoading(true);
        const existingMessages = await chatHandler.loadConversation(currentSessionId);
        setMessages(existingMessages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()));
      } catch (error) {
        console.error('Failed to load messages:', error);
        toast.error('Failed to load conversation history');
      } finally {
        setIsLoading(false);
      }
    };

    loadMessages();
  }, [chatHandler, currentSessionId]);

  const sendMessage = useCallback(async (content: string, files?: File[]) => {
    if (!content && (!files || files.length === 0)) return;
    if (!currentSessionId) return;

    try {
      // Send user message
      const userMessage = await chatHandler.sendMessage(content, files, currentSessionId);
      setMessages(prev => [...prev, userMessage]);
      setIsTyping(true);

      // Auto-rename session if this is the first message and session has default name
      if (currentSession && currentSession.title === 'New Chat' && messages.length === 0) {
        const sessionTitle = content.length > 50 ? content.substring(0, 47) + '...' : content;
        await renameSession(currentSessionId, sessionTitle);
      }

      // Generate and stream AI response
      let currentContent = '';
      const responseGenerator = chatHandler.generateResponse(userMessage);
      
      for await (const chunk of responseGenerator) {
        currentContent = chunk;
        
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          
          if (lastMessage && lastMessage.role === 'assistant') {
            // Update existing streaming message
            newMessages[newMessages.length - 1] = {
              ...lastMessage,
              content: currentContent,
            };
          } else {
            // Create new streaming message
            const streamingMessage: Message = {
              id: 'streaming-' + Date.now(),
              conversationId: currentSessionId,
              role: 'assistant',
              content: currentContent,
              timestamp: new Date(),
            };
            newMessages.push(streamingMessage);
          }
          
          return newMessages;
        });
      }
      
      setIsTyping(false);
      
      // Reload messages to get the final saved version
      const updatedMessages = await chatHandler.loadConversation(currentSessionId);
      setMessages(updatedMessages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()));
      
    } catch (error) {
      console.error('Failed to send message:', error);
      toast.error('Failed to send message. Please try again.');
      setIsTyping(false);
    }
  }, [chatHandler, currentSessionId, currentSession, messages.length, renameSession]);

  return {
    messages,
    isTyping,
    isLoading,
    sendMessage,
  };
}