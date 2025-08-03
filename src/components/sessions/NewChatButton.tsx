import { useSession } from '@/contexts/SessionContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MessageSquarePlus } from 'lucide-react';

export function NewChatButton() {
  const { createSession } = useSession();
  const navigate = useNavigate();

  const handleNewChat = async () => {
    try {
      const sessionId = await createSession();
      navigate(`/chat/${sessionId}`);
    } catch (error) {
      console.error('Failed to create new chat:', error);
    }
  };

  return (
    <Button 
      onClick={handleNewChat}
      className="w-full bg-foreground text-background hover:bg-foreground/90 border-0 perplexity-button"
      size="sm"
    >
      <MessageSquarePlus className="w-4 h-4 mr-2" />
      New Chat
    </Button>
  );
}