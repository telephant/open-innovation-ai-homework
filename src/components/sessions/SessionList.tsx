import { useSession } from '@/contexts/SessionContext';
import { SessionItem } from './SessionItem';
import type { Conversation } from '@/types';

interface SessionListProps {
  sessions: Conversation[];
}

export function SessionList({ sessions }: SessionListProps) {
  const { currentSessionId } = useSession();

  if (sessions.length === 0) {
    return null;
  }

  return (
    <div className="p-3 space-y-2 overflow-y-auto">
      {sessions.map((session) => (
        <SessionItem
          key={session.id}
          session={session}
          isActive={session.id === currentSessionId}
        />
      ))}
    </div>
  );
}