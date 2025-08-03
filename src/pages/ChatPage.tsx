import { ChatContainer } from '@/components/chat/ChatContainer';
import { ChatLayout } from '@/components/layout/ChatLayout';
import { useParams, useNavigate } from 'react-router-dom';
import { useSession } from '@/contexts/SessionContext';
import { useEffect, useRef } from 'react';

export function ChatPage() {
  const { sessionId } = useParams();
  const { currentSessionId, switchSession, createSession, isLoading, sessions } = useSession();
  const navigate = useNavigate();
  const hasHandledRouting = useRef(false);

  useEffect(() => {
    const handleSessionRouting = async () => {
      if (isLoading) return;
      
      console.log('ChatPage routing:', { sessionId, currentSessionId, sessionsLength: sessions.length });
      
      // Prevent infinite loops
      if (hasHandledRouting.current) {
        console.log('Already handled routing, skipping');
        return;
      }

      if (sessionId) {
        // Check if the session exists in our sessions list
        const sessionExists = sessions.some(s => s.id === sessionId);
        if (sessionExists) {
          // If URL has sessionId but it's different from current, switch to it
          if (currentSessionId !== sessionId) {
            console.log('Switching to session from URL:', sessionId);
            switchSession(sessionId);
          }
          // Session is already current, no action needed
        } else {
          console.log('Session not found, redirecting:', sessionId);
          hasHandledRouting.current = true;
          // Session doesn't exist, redirect to default behavior
          if (currentSessionId) {
            navigate(`/chat/${currentSessionId}`, { replace: true });
          } else if (sessions.length > 0) {
            // Use the first available session
            navigate(`/chat/${sessions[0].id}`, { replace: true });
          } else {
            // Create new session
            const newSessionId = await createSession();
            navigate(`/chat/${newSessionId}`, { replace: true });
          }
        }
      } else {
        console.log('No sessionId in URL, redirecting to current or creating new');
        hasHandledRouting.current = true;
        // If no sessionId in URL, redirect to current session or create new one
        if (currentSessionId) {
          navigate(`/chat/${currentSessionId}`, { replace: true });
        } else if (sessions.length > 0) {
          // Use the first available session
          navigate(`/chat/${sessions[0].id}`, { replace: true });
        } else {
          // Create new session
          const newSessionId = await createSession();
          navigate(`/chat/${newSessionId}`, { replace: true });
        }
      }
    };

    handleSessionRouting();
  }, [sessionId, currentSessionId, isLoading, sessions.length]);
  
  // Reset routing flag when sessionId changes
  useEffect(() => {
    hasHandledRouting.current = false;
  }, [sessionId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <ChatLayout>
      <ChatContainer />
    </ChatLayout>
  );
}