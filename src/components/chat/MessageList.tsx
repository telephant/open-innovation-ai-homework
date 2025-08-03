import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from './ChatMessage';
import { MessageCircle, Sparkles, FileText } from 'lucide-react';
import type { Message } from '@/types';

interface MessageListProps {
  messages: Message[];
  scrollAreaRef?: React.RefObject<HTMLDivElement | null>;
}

export function MessageList({ messages, scrollAreaRef }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-foreground rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Welcome to AI Chat
          </h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Start a conversation by typing a message below. You can also upload PDF documents for analysis.
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <span>Smart AI responses</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <FileText className="w-4 h-4 text-green-500" />
              <span>Document analysis</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1" ref={scrollAreaRef}>
      <div className="divide-y divide-border/30">
        {messages.map((message, index) => (
          <div 
            key={message.id} 
            className="animate-in slide-in-from-bottom-4 duration-300"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <ChatMessage message={message} />
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}