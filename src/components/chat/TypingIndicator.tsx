import { Bot } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function TypingIndicator() {
  return (
    <div className="flex gap-3 md:gap-4 p-4 md:p-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
      <Avatar className="h-8 w-8 md:h-9 md:w-9 flex-shrink-0 shadow-sm ring-2 ring-green-100 dark:ring-green-900 ring-white dark:ring-slate-800">
        <AvatarFallback className="bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium">
          <Bot size={16} />
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 space-y-3 min-w-0">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-sm text-green-700 dark:text-green-300">
            AI Assistant
          </span>
        </div>
        
        <div className="bg-white dark:bg-slate-800 border border-border/50 shadow-md rounded-2xl px-4 py-3 max-w-fit">
          <div className="flex items-center gap-1">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></span>
            </div>
            <span className="text-sm text-muted-foreground ml-3">AI is thinking...</span>
          </div>
        </div>
      </div>
    </div>
  );
}