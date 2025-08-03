import { useState } from 'react';
import { useSession } from '@/contexts/SessionContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  MessageCircle, 
  Pencil, 
  Trash2, 
  Check, 
  X 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Conversation } from '@/types';

interface SessionItemProps {
  session: Conversation;
  isActive: boolean;
}

export function SessionItem({ session, isActive }: SessionItemProps) {
  const { switchSession, deleteSession, renameSession } = useSession();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(session.title);
  const [showActions, setShowActions] = useState(false);

  const handleClick = () => {
    if (!isEditing) {
      console.log('Switching to session:', session.id);
      switchSession(session.id);
      navigate(`/chat/${session.id}`);
    }
  };

  const handleRename = async () => {
    if (editTitle.trim() && editTitle !== session.title) {
      await renameSession(session.id, editTitle.trim());
    }
    setIsEditing(false);
    setShowActions(false);
  };

  const handleDelete = async () => {
    await deleteSession(session.id);
    setShowActions(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleRename();
    } else if (e.key === 'Escape') {
      setEditTitle(session.title);
      setIsEditing(false);
    }
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 30) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div
      className={cn(
        'group relative rounded-md px-3 py-2 cursor-pointer perplexity-hover',
        'border border-transparent',
        isActive && 'bg-accent border-border'
      )}
      onClick={handleClick}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => !isEditing && setShowActions(false)}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          'w-6 h-6 rounded-sm flex items-center justify-center flex-shrink-0 mt-1',
          isActive 
            ? 'bg-foreground text-background' 
            : 'bg-muted text-muted-foreground'
        )}>
          <MessageCircle className="w-3.5 h-3.5" />
        </div>

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={handleKeyPress}
                className="h-8 text-sm"
                autoFocus
                onBlur={handleRename}
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRename}
                className="h-8 w-8 p-0"
              >
                <Check className="w-3 h-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setEditTitle(session.title);
                  setIsEditing(false);
                }}
                className="h-8 w-8 p-0"
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          ) : (
            <div>
              <h3 className="font-normal text-sm truncate text-foreground leading-tight">
                {session.title}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">
                  {session.messageCount} message{session.messageCount !== 1 ? 's' : ''}
                </span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(session.updatedAt)}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          {showActions && !isEditing && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                }}
                className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity perplexity-button"
              >
                <Pencil className="w-3 h-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete();
                }}
                className="h-7 w-7 p-0 text-destructive hover:text-destructive/80 hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity perplexity-button"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}