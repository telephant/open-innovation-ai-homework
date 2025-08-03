import { useRef } from 'react';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { useChat } from '@/hooks/useChat';
import { useAutoScroll } from '@/hooks/useAutoScroll';

export function ChatContainer() {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { messages, isTyping, isLoading, sendMessage } = useChat();
  
  useAutoScroll(scrollAreaRef, [messages, isTyping]);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mx-auto mb-4" />
          <p className="text-muted-foreground">Loading conversation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <MessageList messages={messages} scrollAreaRef={scrollAreaRef} />
      {isTyping && <TypingIndicator />}
      <ChatInput onSendMessage={sendMessage} disabled={isTyping} />
    </div>
  );
}