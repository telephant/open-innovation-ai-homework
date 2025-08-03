import { User, Bot } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { FilePreview } from '@/components/upload/FilePreview';
import { cn } from '@/lib/utils';
import type { Message } from '@/types';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={cn(
      'message-container group flex gap-4 px-4 py-6 lg:px-[9em] hover:bg-accent/30 transition-colors duration-150',
      isUser ? 'bg-accent/10 flex-row-reverse' : ''
    )}>
      <Avatar className="h-7 w-7 flex-shrink-0">
        <AvatarFallback
          className={cn(
            'text-xs font-medium',
            isUser 
              ? 'bg-foreground text-background' 
              : 'bg-muted text-muted-foreground'
          )}
        >
          {isUser ? <User size={14} /> : <Bot size={14} />}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 space-y-2 min-w-0">
        <div className={cn(
          'flex items-center gap-3',
          isUser ? 'flex-row-reverse' : ''
        )}>
          <span className="font-medium text-sm text-foreground">
            {isUser ? 'You' : 'Assistant'}
          </span>
          <span className="text-xs text-muted-foreground hidden sm:inline">
            {new Date(message.timestamp).toLocaleTimeString()}
          </span>
        </div>
        
        <div className={cn(
          'content-text',
          isUser ? 'text-right' : ''
        )}>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
            {message.content}
          </p>
        </div>
        
        {message.attachments && message.attachments.length > 0 && (
          <div className={cn(
            'flex flex-wrap gap-2 mt-3',
            isUser ? 'justify-end mr-1' : 'ml-1'
          )}>
            {message.attachments.map((attachment) => (
              <div key={attachment.id} className={cn(
                'animate-in duration-300',
                isUser ? 'slide-in-from-right-2' : 'slide-in-from-left-2'
              )}>
                <FilePreview attachment={attachment} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}