import { useState, useRef, type FormEvent } from 'react';
import { Send, Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/upload/FileUpload';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSendMessage: (content: string, files?: File[]) => void;
  disabled?: boolean;
}

export function ChatInput({ onSendMessage, disabled }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (message.trim() || attachedFiles.length > 0) {
      onSendMessage(message.trim(), attachedFiles);
      setMessage('');
      setAttachedFiles([]);
      setShowFileUpload(false);
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleFilesSelected = (files: File[]) => {
    setAttachedFiles(files);
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  };

  const canSend = !disabled && (message.trim() || attachedFiles.length > 0);

  return (
    <div className="border-t border-border/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
      {showFileUpload && (
        <div className="p-4 pb-0 animate-in slide-in-from-bottom-2 duration-200">
          <FileUpload
            onFilesSelected={handleFilesSelected}
            maxFiles={3}
          />
        </div>
      )}
      
      <div className="p-4">
        <form onSubmit={handleSubmit} className="flex items-end gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setShowFileUpload(!showFileUpload)}
            disabled={disabled}
            className={cn(
              'h-9 w-9 rounded-lg perplexity-button perplexity-hover',
              showFileUpload 
                ? 'bg-accent text-foreground' 
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Paperclip size={16} className={cn(
              'transition-transform duration-150 self-center',
              showFileUpload && 'rotate-45'
            )} />
          </Button>

          <div className={cn(
            'flex-1 relative rounded-lg border bg-input transition-all duration-150 perplexity-focus',
            isFocused && 'ring-1 ring-ring'
          )}>
            <textarea
              ref={textareaRef}
              value={message}
              onChange={handleTextareaChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Ask anything..."
              disabled={disabled}
              rows={1}
              className="w-full px-3 py-2.5 bg-transparent border-0 outline-none resize-none text-sm placeholder:text-muted-foreground max-h-[120px]"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
          </div>

          <Button 
            type="submit" 
            size="icon"
            disabled={!canSend}
            className={cn(
              'h-9 w-9 rounded-lg perplexity-button self-center',
              canSend 
                ? 'bg-foreground text-background hover:bg-foreground/90' 
                : 'bg-muted text-muted-foreground'
            )}
          >
            <Send size={16} />
          </Button>
        </form>

        {attachedFiles.length > 0 && (
          <div className="mt-3 text-xs text-muted-foreground">
            {attachedFiles.length} file{attachedFiles.length > 1 ? 's' : ''} selected
          </div>
        )}
      </div>
    </div>
  );
}